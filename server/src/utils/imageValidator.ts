import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AppError } from "./appError.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOADS_ROOT = path.resolve(__dirname, "../../uploads");

export type AllowedImageMime = "image/jpeg" | "image/png" | "image/webp";

export const ALLOWED_IMAGE_MIMES: readonly AllowedImageMime[] = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

/**
 * Inspects file magic bytes to verify genuine JPEG, PNG, or WebP payload
 * regardless of client-declared MIME type or filename extension.
 */
export function detectImageMimeFromBuffer(buffer: Buffer): AllowedImageMime | null {
  if (buffer.length < 12) return null;

  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }

  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "image/png";
  }

  const riff = buffer.subarray(0, 4).toString("ascii");
  const webp = buffer.subarray(8, 12).toString("ascii");
  if (riff === "RIFF" && webp === "WEBP") {
    return "image/webp";
  }

  return null;
}

export function mimeToExtension(mime: AllowedImageMime): string {
  switch (mime) {
    case "image/jpeg":
      return "jpg";
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
  }
}

export function validateImageBuffer(buffer: Buffer, maxSizeMb: number): AllowedImageMime {
  const maxBytes = maxSizeMb * 1024 * 1024;
  if (buffer.length === 0) {
    throw new AppError("Uploaded image file is empty.", 400, "EMPTY_FILE");
  }
  if (buffer.length > maxBytes) {
    throw new AppError(
      `Image exceeds the maximum allowed size of ${maxSizeMb} MB.`,
      413,
      "FILE_TOO_LARGE"
    );
  }
  const detected = detectImageMimeFromBuffer(buffer);
  if (!detected) {
    throw new AppError(
      "Invalid image format. Only genuine JPEG, PNG, and WebP images are supported.",
      400,
      "INVALID_IMAGE_TYPE"
    );
  }
  return detected;
}

export interface ParsedInlineImage {
  base64: string;
  mimeType: AllowedImageMime;
}

/**
 * Safely decodes a base64 data URL, reads a locally uploaded /uploads/... image,
 * or fetches a safe HTTPS image URL for multimodal Gemini analysis.
 */
export async function resolveProductImageForAI(
  imageInput: string,
  maxSizeMb: number
): Promise<ParsedInlineImage | null> {
  const trimmed = imageInput.trim();
  if (!trimmed) return null;

  // 1. Base64 data URL
  const dataUrlMatch = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(trimmed);
  if (dataUrlMatch) {
    const base64Clean = dataUrlMatch[2].replace(/\s+/g, "");
    const buffer = Buffer.from(base64Clean, "base64");
    const mimeType = validateImageBuffer(buffer, maxSizeMb);
    return { base64: buffer.toString("base64"), mimeType };
  }

  // 2. Local server upload path (/uploads/...)
  if (trimmed.startsWith("/uploads/")) {
    const relative = trimmed.slice("/uploads/".length);
    const resolvedPath = path.resolve(UPLOADS_ROOT, relative);
    if (!resolvedPath.startsWith(UPLOADS_ROOT + path.sep)) {
      throw new AppError("Invalid local upload path.", 400, "INVALID_IMAGE_URL");
    }
    try {
      const buffer = await fs.readFile(resolvedPath);
      const mimeType = validateImageBuffer(buffer, maxSizeMb);
      return { base64: buffer.toString("base64"), mimeType };
    } catch {
      return null;
    }
  }

  // 3. External HTTPS URL (with SSRF guard)
  if (/^https:\/\//i.test(trimmed)) {
    const parsedUrl = new URL(trimmed);
    const hostname = parsedUrl.hostname.toLowerCase();
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "0.0.0.0" ||
      hostname.startsWith("169.254.") ||
      hostname.startsWith("10.") ||
      hostname.startsWith("192.168.")
    ) {
      throw new AppError("Unsupported image host.", 400, "INVALID_IMAGE_URL");
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12_000);
    try {
      const response = await fetch(trimmed, { signal: controller.signal });
      if (!response.ok) {
        throw new AppError(
          "Unable to download product image from the provided URL.",
          400,
          "IMAGE_FETCH_FAILED"
        );
      }
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const mimeType = validateImageBuffer(buffer, maxSizeMb);
      return { base64: buffer.toString("base64"), mimeType };
    } finally {
      clearTimeout(timeout);
    }
  }

  return null;
}
