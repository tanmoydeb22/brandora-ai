import crypto from "node:crypto";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { pool, queryRows } from "../config/db.js";
import { AppError } from "../utils/appError.js";
import { mapProductRow } from "../utils/mappers.js";
import type { ProductPayload } from "../validators/domain.validators.js";

export interface ProductQueryOptions {
  search?: string;
  category?: string;
  sort?: string;
}

async function assertBrandOwnership(userId: string, brandId: string | null) {
  if (!brandId) return;
  const rows = await queryRows<RowDataPacket[]>(
    "SELECT id FROM brands WHERE id = ? AND user_id = ? LIMIT 1",
    [brandId, userId]
  );
  if (!rows[0]) {
    throw new AppError("Referenced brand does not belong to your account.", 403, "FORBIDDEN");
  }
}

export async function listProducts(userId: string, options: ProductQueryOptions = {}) {
  const clauses = ["user_id = ?"];
  const params: unknown[] = [userId];

  if (options.category && options.category !== "all") {
    clauses.push("category = ?");
    params.push(options.category);
  }

  if (options.search?.trim()) {
    const like = `%${options.search.trim()}%`;
    clauses.push("(product_name LIKE ? OR description LIKE ? OR category LIKE ?)");
    params.push(like, like, like);
  }

  let orderBy = "created_at DESC";
  switch (options.sort) {
    case "oldest":
      orderBy = "created_at ASC";
      break;
    case "name":
      orderBy = "product_name ASC";
      break;
    case "price-asc":
      orderBy = "price IS NULL ASC, price ASC";
      break;
    case "price-desc":
      orderBy = "price IS NULL ASC, price DESC";
      break;
  }

  const rows = await queryRows<RowDataPacket[]>(
    `SELECT * FROM products WHERE ${clauses.join(" AND ")} ORDER BY ${orderBy}`,
    params
  );
  return rows.map(mapProductRow);
}

export async function getProductById(userId: string, id: string) {
  const rows = await queryRows<RowDataPacket[]>(
    "SELECT * FROM products WHERE id = ? AND user_id = ? LIMIT 1",
    [id, userId]
  );
  if (!rows[0]) {
    throw new AppError("Product not found.", 404, "NOT_FOUND");
  }
  return mapProductRow(rows[0]);
}

export async function createProduct(userId: string, payload: ProductPayload) {
  await assertBrandOwnership(userId, payload.brandId);
  const id = crypto.randomUUID();
  await pool.query(
    `INSERT INTO products (
      id, user_id, brand_id, product_name, category, description, price, currency,
      target_audience, key_features, image_url, product_url, additional_information
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      userId,
      payload.brandId,
      payload.productName,
      payload.category,
      payload.description,
      payload.price,
      payload.currency,
      payload.targetAudience,
      JSON.stringify(payload.keyFeatures),
      payload.imageUrl,
      payload.productUrl,
      payload.additionalInformation,
    ]
  );
  return getProductById(userId, id);
}

export async function updateProduct(userId: string, id: string, payload: ProductPayload) {
  await assertBrandOwnership(userId, payload.brandId);
  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE products SET
      brand_id = ?, product_name = ?, category = ?, description = ?, price = ?,
      currency = ?, target_audience = ?, key_features = ?, image_url = ?,
      product_url = ?, additional_information = ?
     WHERE id = ? AND user_id = ?`,
    [
      payload.brandId,
      payload.productName,
      payload.category,
      payload.description,
      payload.price,
      payload.currency,
      payload.targetAudience,
      JSON.stringify(payload.keyFeatures),
      payload.imageUrl,
      payload.productUrl,
      payload.additionalInformation,
      id,
      userId,
    ]
  );
  if (result.affectedRows === 0) {
    throw new AppError("Product not found.", 404, "NOT_FOUND");
  }
  return getProductById(userId, id);
}

export async function deleteProduct(userId: string, id: string) {
  const [result] = await pool.query<ResultSetHeader>(
    "DELETE FROM products WHERE id = ? AND user_id = ?",
    [id, userId]
  );
  if (result.affectedRows === 0) {
    throw new AppError("Product not found.", 404, "NOT_FOUND");
  }
  return { id };
}
