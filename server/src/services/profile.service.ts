import fs from "node:fs/promises";
import path from "node:path";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { pool, queryRows } from "../config/db.js";
import { AppError } from "../utils/appError.js";
import { mapProfileRow } from "../utils/mappers.js";
import { UPLOADS_ROOT } from "../utils/imageValidator.js";
import type { ProfileUpdatePayload } from "../validators/domain.validators.js";

export async function getProfile(userId: string) {
  const rows = await queryRows<RowDataPacket[]>(
    "SELECT id, full_name, email, preferences, created_at, updated_at FROM users WHERE id = ? LIMIT 1",
    [userId]
  );
  if (!rows[0]) {
    throw new AppError("User profile not found.", 404, "NOT_FOUND");
  }
  return mapProfileRow(rows[0]);
}

export async function updateProfile(userId: string, payload: ProfileUpdatePayload) {
  const existing = await getProfile(userId);
  const nextName = payload.fullName ?? existing.fullName;
  const nextPreferences = payload.preferences
    ? { ...existing.preferences, ...payload.preferences }
    : existing.preferences;

  await pool.query("UPDATE users SET full_name = ?, preferences = ? WHERE id = ?", [
    nextName,
    JSON.stringify(nextPreferences),
    userId,
  ]);
  return getProfile(userId);
}

export async function deleteAccount(userId: string) {
  // Clean up user's local upload folders
  for (const bucket of ["product-images", "brand-logos"] as const) {
    const userFolder = path.resolve(UPLOADS_ROOT, bucket, userId);
    if (userFolder.startsWith(UPLOADS_ROOT + path.sep)) {
      await fs.rm(userFolder, { recursive: true, force: true }).catch(() => undefined);
    }
  }

  const [result] = await pool.query<ResultSetHeader>("DELETE FROM users WHERE id = ?", [userId]);
  if (result.affectedRows === 0) {
    throw new AppError("User account not found.", 404, "NOT_FOUND");
  }
  return { deleted: true };
}
