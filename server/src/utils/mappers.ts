/* eslint-disable @typescript-eslint/no-explicit-any */

function parseJsonField<T>(value: unknown, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
  return value as T;
}

function toIsoString(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? value : parsed.toISOString();
  }
  return new Date().toISOString();
}

export function mapProfileRow(row: Record<string, any>) {
  return {
    id: String(row.id),
    fullName: String(row.full_name ?? ""),
    email: String(row.email ?? ""),
    preferences: parseJsonField<Record<string, unknown>>(row.preferences, {}),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

export function mapBrandRow(row: Record<string, any>) {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    brandName: String(row.brand_name ?? ""),
    description: String(row.description ?? ""),
    category: String(row.category ?? ""),
    website: String(row.website ?? ""),
    logoUrl: String(row.logo_url ?? ""),
    targetAudience: String(row.target_audience ?? ""),
    brandTone: String(row.brand_tone ?? "Friendly"),
    brandPersonality: String(row.brand_personality ?? ""),
    preferredLanguage: String(row.preferred_language ?? "English"),
    preferredPlatforms: parseJsonField<string[]>(row.preferred_platforms, []),
    brandColors: parseJsonField(row.brand_colors, {
      primary: "#635BFF",
      secondary: "#171329",
      accent: "#D946EF",
    }),
    businessLocation: String(row.business_location ?? ""),
    ctaStyle: String(row.cta_style ?? ""),
    additionalInstructions: String(row.additional_instructions ?? ""),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

export function mapProductRow(row: Record<string, any>) {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    brandId: row.brand_id ? String(row.brand_id) : null,
    productName: String(row.product_name ?? ""),
    category: String(row.category ?? ""),
    description: String(row.description ?? ""),
    price: row.price !== null && row.price !== undefined ? Number(row.price) : null,
    currency: String(row.currency ?? "BDT"),
    targetAudience: String(row.target_audience ?? ""),
    keyFeatures: parseJsonField<string[]>(row.key_features, []),
    imageUrl: String(row.image_url ?? ""),
    productUrl: String(row.product_url ?? ""),
    additionalInformation: String(row.additional_information ?? ""),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

export function mapCampaignRow(row: Record<string, any>) {
  const settings = parseJsonField<Record<string, any>>(row.campaign_settings, {});
  return {
    id: String(row.id),
    userId: String(row.user_id),
    brandId: row.brand_id ? String(row.brand_id) : null,
    productId: row.product_id ? String(row.product_id) : null,
    productNameSnapshot:
      typeof settings.productNameSnapshot === "string" ? settings.productNameSnapshot : undefined,
    productImageSnapshot:
      typeof settings.productImageSnapshot === "string" ? settings.productImageSnapshot : undefined,
    campaignName: String(row.campaign_name ?? ""),
    campaignObjective: String(row.campaign_objective ?? "Sales Conversion"),
    platform: String(row.platform ?? "Facebook"),
    language: String(row.language ?? "English"),
    brandTone: String(row.brand_tone ?? "Friendly"),
    targetAudience: String(row.target_audience ?? "General"),
    campaignSettings: {
      specialOffer: settings.specialOffer,
      discount: settings.discount,
      campaignDuration: settings.campaignDuration,
      additionalInstructions: settings.additionalInstructions,
      selectedSections: Array.isArray(settings.selectedSections) ? settings.selectedSections : [],
      editedSections: Array.isArray(settings.editedSections) ? settings.editedSections : [],
    },
    productAnalysis: parseJsonField<Record<string, unknown>>(row.product_analysis, {}),
    generatedContent: parseJsonField<Record<string, unknown>>(row.generated_content, {}),
    status: (row.status as "draft" | "saved" | "archived") ?? "saved",
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}
