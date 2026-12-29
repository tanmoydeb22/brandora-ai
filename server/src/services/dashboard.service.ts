import type { RowDataPacket } from "mysql2/promise";
import { queryRows } from "../config/db.js";
import { mapBrandRow, mapCampaignRow, mapProductRow } from "../utils/mappers.js";

interface CountRow extends RowDataPacket {
  total: number;
}

export async function getDashboardSummary(userId: string) {
  const [brands, productCount, campaignCount, recentProducts, recentCampaigns] = await Promise.all([
    queryRows<RowDataPacket[]>(
      "SELECT * FROM brands WHERE user_id = ? ORDER BY updated_at DESC LIMIT 1",
      [userId]
    ),
    queryRows<CountRow[]>("SELECT COUNT(*) AS total FROM products WHERE user_id = ?", [userId]),
    queryRows<CountRow[]>("SELECT COUNT(*) AS total FROM campaigns WHERE user_id = ?", [userId]),
    queryRows<RowDataPacket[]>(
      "SELECT * FROM products WHERE user_id = ? ORDER BY created_at DESC LIMIT 4",
      [userId]
    ),
    queryRows<RowDataPacket[]>(
      "SELECT * FROM campaigns WHERE user_id = ? ORDER BY created_at DESC LIMIT 4",
      [userId]
    ),
  ]);

  return {
    counts: {
      savedProducts: Number(productCount[0]?.total ?? 0),
      savedCampaigns: Number(campaignCount[0]?.total ?? 0),
    },
    primaryBrand: brands[0] ? mapBrandRow(brands[0]) : null,
    recentProducts: recentProducts.map(mapProductRow),
    recentCampaigns: recentCampaigns.map(mapCampaignRow),
  };
}
