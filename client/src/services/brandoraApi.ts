import { apiRequest } from "./apiClient";
import type {
  BrandProfile,
  BrandTone,
  Campaign,
  CampaignContent,
  CampaignLanguage,
  CampaignObjective,
  CampaignSectionKey,
  MarketingPlatform,
  Product,
  ProductAnalysis,
  UserPreferences,
  UserProfile,
} from "@/types";

export const brandsApi = {
  async list(): Promise<BrandProfile[]> {
    const res = await apiRequest<BrandProfile[]>("/brands");
    return res.data;
  },
  async create(
    payload: Omit<BrandProfile, "id" | "userId" | "createdAt" | "updatedAt">
  ): Promise<BrandProfile> {
    const res = await apiRequest<BrandProfile>("/brands", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },
  async update(
    id: string,
    payload: Omit<BrandProfile, "id" | "userId" | "createdAt" | "updatedAt">
  ): Promise<BrandProfile> {
    const res = await apiRequest<BrandProfile>(`/brands/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    return res.data;
  },
  async remove(id: string): Promise<{ id: string }> {
    const res = await apiRequest<{ id: string }>(`/brands/${id}`, { method: "DELETE" });
    return res.data;
  },
};

export const productsApi = {
  async list(): Promise<Product[]> {
    const res = await apiRequest<Product[]>("/products");
    return res.data;
  },
  async create(
    payload: Omit<Product, "id" | "userId" | "createdAt" | "updatedAt">
  ): Promise<Product> {
    const res = await apiRequest<Product>("/products", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },
  async update(
    id: string,
    payload: Omit<Product, "id" | "userId" | "createdAt" | "updatedAt">
  ): Promise<Product> {
    const res = await apiRequest<Product>(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    return res.data;
  },
  async remove(id: string): Promise<{ id: string }> {
    const res = await apiRequest<{ id: string }>(`/products/${id}`, { method: "DELETE" });
    return res.data;
  },
};

export const campaignsApi = {
  async list(): Promise<Campaign[]> {
    const res = await apiRequest<Campaign[]>("/campaigns");
    return res.data;
  },
  async get(id: string): Promise<Campaign> {
    const res = await apiRequest<Campaign>(`/campaigns/${id}`);
    return res.data;
  },
  async create(
    payload: Omit<Campaign, "id" | "userId" | "createdAt" | "updatedAt">
  ): Promise<Campaign> {
    const res = await apiRequest<Campaign>("/campaigns", {
      method: "POST",
      body: JSON.stringify({
        brandId: payload.brandId ?? null,
        productId: payload.productId ?? null,
        campaignName: payload.campaignName,
        campaignObjective: payload.campaignObjective,
        platform: payload.platform,
        language: payload.language,
        brandTone: payload.brandTone,
        targetAudience: payload.targetAudience,
        campaignSettings: {
          ...payload.campaignSettings,
          productNameSnapshot: payload.productNameSnapshot,
          productImageSnapshot: payload.productImageSnapshot,
        },
        productAnalysis: payload.productAnalysis,
        generatedContent: payload.generatedContent,
        status: payload.status,
      }),
    });
    return res.data;
  },
  async update(
    id: string,
    payload: Omit<Campaign, "id" | "userId" | "createdAt" | "updatedAt">
  ): Promise<Campaign> {
    const res = await apiRequest<Campaign>(`/campaigns/${id}`, {
      method: "PUT",
      body: JSON.stringify({
        brandId: payload.brandId ?? null,
        productId: payload.productId ?? null,
        campaignName: payload.campaignName,
        campaignObjective: payload.campaignObjective,
        platform: payload.platform,
        language: payload.language,
        brandTone: payload.brandTone,
        targetAudience: payload.targetAudience,
        campaignSettings: {
          ...payload.campaignSettings,
          productNameSnapshot: payload.productNameSnapshot,
          productImageSnapshot: payload.productImageSnapshot,
        },
        productAnalysis: payload.productAnalysis,
        generatedContent: payload.generatedContent,
        status: payload.status,
      }),
    });
    return res.data;
  },
  async duplicate(id: string): Promise<Campaign> {
    const res = await apiRequest<Campaign>(`/campaigns/${id}/duplicate`, {
      method: "POST",
    });
    return res.data;
  },
  async remove(id: string): Promise<{ id: string }> {
    const res = await apiRequest<{ id: string }>(`/campaigns/${id}`, { method: "DELETE" });
    return res.data;
  },
};

export interface AIProductPayload {
  productName: string;
  category: string;
  description: string;
  price: number | null;
  currency: string;
  targetAudience: string;
  keyFeatures: string[];
  additionalInformation: string;
  image: string;
}

export const aiApi = {
  async analyzeProduct(payload: AIProductPayload): Promise<ProductAnalysis> {
    const res = await apiRequest<ProductAnalysis>("/ai/analyze-product", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async generateCampaign(payload: {
    product: AIProductPayload;
    productAnalysis?: ProductAnalysis;
    brandProfile?: Partial<BrandProfile> | null;
    platform: MarketingPlatform;
    objective: CampaignObjective;
    brandTone: BrandTone;
    language: CampaignLanguage;
    targetAudience: string;
    campaignName?: string;
    specialOffer?: string;
    discount?: string;
    campaignDuration?: string;
    additionalInstructions?: string;
    selectedSections?: CampaignSectionKey[];
  }): Promise<CampaignContent> {
    const res = await apiRequest<CampaignContent>("/ai/generate-campaign", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async regenerateSection(payload: {
    sectionKey: CampaignSectionKey;
    refinementInstruction?: string;
    product: AIProductPayload;
    brandProfile?: Partial<BrandProfile> | null;
    platform: MarketingPlatform;
    objective: CampaignObjective;
    brandTone: BrandTone;
    language: CampaignLanguage;
    targetAudience: string;
    existingContent: CampaignContent;
  }): Promise<{ sectionKey: CampaignSectionKey; value: string | string[] }> {
    const res = await apiRequest<{ sectionKey: CampaignSectionKey; value: string | string[] }>(
      "/ai/regenerate-section",
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    return res.data;
  },
};

export const accountApi = {
  async getProfile(): Promise<UserProfile> {
    const res = await apiRequest<UserProfile>("/profile");
    return res.data;
  },
  async updateProfile(payload: {
    fullName?: string;
    preferences?: Partial<UserPreferences>;
  }): Promise<UserProfile> {
    const res = await apiRequest<UserProfile>("/profile", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    return res.data;
  },
  async deleteAccount(): Promise<{ deleted: boolean }> {
    const res = await apiRequest<{ deleted: boolean }>("/profile", { method: "DELETE" });
    return res.data;
  },
  async changePassword(payload: {
    currentPassword: string;
    newPassword: string;
  }): Promise<{ updated: boolean }> {
    const res = await apiRequest<{ updated: boolean }>("/auth/change-password", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },
  async uploadImage(
    file: File,
    bucket: "product-images" | "brand-logos"
  ): Promise<{ url: string; path: string }> {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("bucket", bucket);
    const res = await apiRequest<{ url: string; path: string }>("/uploads/image", {
      method: "POST",
      body: formData,
    });
    return res.data;
  },
};
