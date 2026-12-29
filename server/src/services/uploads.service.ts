import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { env } from "../config/env.js";
import { AppError } from "../utils/appError.js";
import { mimeToExtension, UPLOADS_ROOT, validateImageBuffer } from "../utils/imageValidator.js";

export type UploadBucket = "product-images" | "brand-logos";

export async function uploadUserImage(userId: string, fileBuffer: Buffer, bucket: UploadBucket) {
  const verifiedMime = validateImageBuffer(fileBuffer, env.MAX_UPLOAD_SIZE_MB);
  const ext = mimeToExtension(verifiedMime);
  const filename = `${crypto.randomUUID()}.${ext}`;
  const targetDir = path.resolve(UPLOADS_ROOT, bucket, userId);

  if (!targetDir.startsWith(UPLOADS_ROOT + path.sep)) {
    throw new AppError("Invalid upload path.", 400, "INVALID_PATH");
  }

  await fs.mkdir(targetDir, { recursive: true });
  const targetFile = path.join(targetDir, filename);
  await fs.writeFile(targetFile, fileBuffer);

  const publicPath = `/uploads/${bucket}/${userId}/${filename}`;

  return {
    url: publicPath,
    path: `${bucket}/${userId}/${filename}`,
    bucket,
    mimeType: verifiedMime,
    sizeBytes: fileBuffer.length,
  };
}
