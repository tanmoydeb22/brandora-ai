import crypto from "node:crypto";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { pool, queryRows } from "../config/db.js";
import { AppError } from "../utils/appError.js";
import { mapBrandRow } from "../utils/mappers.js";
import type { BrandPayload } from "../validators/domain.validators.js";

export async function listBrands(userId: string) {
  const rows = await queryRows<RowDataPacket[]>(
    "SELECT * FROM brands WHERE user_id = ? ORDER BY created_at DESC",
    [userId]
  );
  return rows.map(mapBrandRow);
}

export async function getBrandById(userId: string, id: string) {
  const rows = await queryRows<RowDataPacket[]>(
    "SELECT * FROM brands WHERE id = ? AND user_id = ? LIMIT 1",
    [id, userId]
  );
  if (!rows[0]) {
    throw new AppError("Brand not found.", 404, "NOT_FOUND");
  }
  return mapBrandRow(rows[0]);
}

export async function createBrand(userId: string, payload: BrandPayload) {
  const id = crypto.randomUUID();
  await pool.query(
    `INSERT INTO brands (
      id, user_id, brand_name, description, category, website, logo_url,
      target_audience, brand_tone, brand_personality, preferred_language,
      preferred_platforms, brand_colors, business_location, cta_style, additional_instructions
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      userId,
      payload.brandName,
      payload.description,
      payload.category,
      payload.website,
      payload.logoUrl,
      payload.targetAudience,
      payload.brandTone,
      payload.brandPersonality,
      payload.preferredLanguage,
      JSON.stringify(payload.preferredPlatforms),
      JSON.stringify(payload.brandColors),
      payload.businessLocation,
      payload.ctaStyle,
      payload.additionalInstructions,
    ]
  );
  return getBrandById(userId, id);
}

export async function updateBrand(userId: string, id: string, payload: BrandPayload) {
  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE brands SET
      brand_name = ?, description = ?, category = ?, website = ?, logo_url = ?,
      target_audience = ?, brand_tone = ?, brand_personality = ?, preferred_language = ?,
      preferred_platforms = ?, brand_colors = ?, business_location = ?, cta_style = ?,
      additional_instructions = ?
     WHERE id = ? AND user_id = ?`,
    [
      payload.brandName,
      payload.description,
      payload.category,
      payload.website,
      payload.logoUrl,
      payload.targetAudience,
      payload.brandTone,
      payload.brandPersonality,
      payload.preferredLanguage,
      JSON.stringify(payload.preferredPlatforms),
      JSON.stringify(payload.brandColors),
      payload.businessLocation,
      payload.ctaStyle,
      payload.additionalInstructions,
      id,
      userId,
    ]
  );

  if (result.affectedRows === 0) {
    throw new AppError("Brand not found.", 404, "NOT_FOUND");
  }
  return getBrandById(userId, id);
}

export async function deleteBrand(userId: string, id: string) {
  const [result] = await pool.query<ResultSetHeader>(
    "DELETE FROM brands WHERE id = ? AND user_id = ?",
    [id, userId]
  );
  if (result.affectedRows === 0) {
    throw new AppError("Brand not found.", 404, "NOT_FOUND");
  }
  return { id };
}
