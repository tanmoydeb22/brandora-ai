import crypto from "node:crypto";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { pool, queryRows } from "../config/db.js";
import { AppError } from "../utils/appError.js";
import { mapCampaignRow } from "../utils/mappers.js";
import type { CampaignPayload } from "../validators/domain.validators.js";

export interface CampaignQueryOptions {
  search?: string;
  platform?: string;
  productId?: string;
  dateFrom?: string;
  sort?: string;
}

async function assertReferencesOwnership(
  userId: string,
  brandId: string | null,
  productId: string | null
) {
  if (brandId) {
    const rows = await queryRows<RowDataPacket[]>(
      "SELECT id FROM brands WHERE id = ? AND user_id = ? LIMIT 1",
      [brandId, userId]
    );
    if (!rows[0]) {
      throw new AppError("Referenced brand does not belong to your account.", 403, "FORBIDDEN");
    }
  }
  if (productId) {
    const rows = await queryRows<RowDataPacket[]>(
      "SELECT id FROM products WHERE id = ? AND user_id = ? LIMIT 1",
      [productId, userId]
    );
    if (!rows[0]) {
      throw new AppError("Referenced product does not belong to your account.", 403, "FORBIDDEN");
    }
  }
}

export async function listCampaigns(userId: string, options: CampaignQueryOptions = {}) {
  const clauses = ["user_id = ?"];
  const params: unknown[] = [userId];

  if (options.platform && options.platform !== "all") {
    clauses.push("platform = ?");
    params.push(options.platform);
  }
  if (options.productId && options.productId !== "all") {
    clauses.push("product_id = ?");
    params.push(options.productId);
  }
  if (options.dateFrom) {
    clauses.push("created_at >= ?");
    params.push(new Date(options.dateFrom));
  }
  if (options.search?.trim()) {
    const like = `%${options.search.trim()}%`;
    clauses.push("(campaign_name LIKE ? OR campaign_objective LIKE ? OR platform LIKE ?)");
    params.push(like, like, like);
  }

  const orderBy = options.sort === "oldest" ? "created_at ASC" : "created_at DESC";
  const rows = await queryRows<RowDataPacket[]>(
    `SELECT * FROM campaigns WHERE ${clauses.join(" AND ")} ORDER BY ${orderBy}`,
    params
  );
  return rows.map(mapCampaignRow);
}

export async function getCampaignById(userId: string, id: string) {
  const rows = await queryRows<RowDataPacket[]>(
    "SELECT * FROM campaigns WHERE id = ? AND user_id = ? LIMIT 1",
    [id, userId]
  );
  if (!rows[0]) {
    throw new AppError("Campaign not found.", 404, "NOT_FOUND");
  }
  return mapCampaignRow(rows[0]);
}

export async function createCampaign(userId: string, payload: CampaignPayload) {
  await assertReferencesOwnership(userId, payload.brandId, payload.productId);
  const id = crypto.randomUUID();
  await pool.query(
    `INSERT INTO campaigns (
      id, user_id, brand_id, product_id, campaign_name, campaign_objective,
      platform, language, brand_tone, target_audience, campaign_settings,
      product_analysis, generated_content, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      userId,
      payload.brandId,
      payload.productId,
      payload.campaignName,
      payload.campaignObjective,
      payload.platform,
      payload.language,
      payload.brandTone,
      payload.targetAudience,
      JSON.stringify(payload.campaignSettings),
      JSON.stringify(payload.productAnalysis),
      JSON.stringify(payload.generatedContent),
      payload.status,
    ]
  );
  return getCampaignById(userId, id);
}

export async function updateCampaign(userId: string, id: string, payload: CampaignPayload) {
  await assertReferencesOwnership(userId, payload.brandId, payload.productId);
  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE campaigns SET
      brand_id = ?, product_id = ?, campaign_name = ?, campaign_objective = ?,
      platform = ?, language = ?, brand_tone = ?, target_audience = ?,
      campaign_settings = ?, product_analysis = ?, generated_content = ?, status = ?
     WHERE id = ? AND user_id = ?`,
    [
      payload.brandId,
      payload.productId,
      payload.campaignName,
      payload.campaignObjective,
      payload.platform,
      payload.language,
      payload.brandTone,
      payload.targetAudience,
      JSON.stringify(payload.campaignSettings),
      JSON.stringify(payload.productAnalysis),
      JSON.stringify(payload.generatedContent),
      payload.status,
      id,
      userId,
    ]
  );

  if (result.affectedRows === 0) {
    throw new AppError("Campaign not found.", 404, "NOT_FOUND");
  }
  return getCampaignById(userId, id);
}

export async function duplicateCampaign(userId: string, id: string) {
  const sourceRows = await queryRows<RowDataPacket[]>(
    "SELECT * FROM campaigns WHERE id = ? AND user_id = ? LIMIT 1",
    [id, userId]
  );
  const source = sourceRows[0];
  if (!source) {
    throw new AppError("Campaign not found.", 404, "NOT_FOUND");
  }

  const newId = crypto.randomUUID();
  const toJson = (val: unknown) => (typeof val === "string" ? val : JSON.stringify(val ?? {}));

  await pool.query(
    `INSERT INTO campaigns (
      id, user_id, brand_id, product_id, campaign_name, campaign_objective,
      platform, language, brand_tone, target_audience, campaign_settings,
      product_analysis, generated_content, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      newId,
      userId,
      source.brand_id,
      source.product_id,
      `${source.campaign_name} (Copy)`,
      source.campaign_objective,
      source.platform,
      source.language,
      source.brand_tone,
      source.target_audience,
      toJson(source.campaign_settings),
      toJson(source.product_analysis),
      toJson(source.generated_content),
      source.status,
    ]
  );
  return getCampaignById(userId, newId);
}

export async function deleteCampaign(userId: string, id: string) {
  const [result] = await pool.query<ResultSetHeader>(
    "DELETE FROM campaigns WHERE id = ? AND user_id = ?",
    [id, userId]
  );
  if (result.affectedRows === 0) {
    throw new AppError("Campaign not found.", 404, "NOT_FOUND");
  }
  return { id };
}
