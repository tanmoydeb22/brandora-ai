export type MarketingPlatform =
  | "Facebook"
  | "Instagram"
  | "TikTok"
  | "General E-commerce"
  | "Multiple Platforms";

export type CampaignObjective =
  | "Product Awareness"
  | "Sales Conversion"
  | "Engagement"
  | "New Product Launch"
  | "Seasonal Campaign"
  | "Brand Awareness";

export type BrandTone =
  | "Professional"
  | "Friendly"
  | "Luxury"
  | "Minimal"
  | "Playful"
  | "Bold"
  | "Emotional"
  | "Persuasive";

export type CampaignLanguage =
  | "English"
  | "Bangla"
  | "Banglish"
  | "Bilingual Bangla + English";

export type AudiencePreset =
  | "General"
  | "Students"
  | "Young Adults"
  | "Professionals"
  | "Parents"
  | "Fashion Enthusiasts"
  | "Skincare Enthusiasts"
  | "Custom Audience";

export type ThemeMode = "light" | "dark" | "system";

export interface UserPreferences {
  preferredLanguage: CampaignLanguage;
  defaultBrandId?: string;
  defaultPlatform: MarketingPlatform;
  defaultBrandTone: BrandTone;
  defaultAudience: AudiencePreset;
  defaultContentStyle: string;
  theme: ThemeMode;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface BrandColors {
  primary: string;
  secondary: string;
  accent: string;
}

export interface BrandProfile {
  id: string;
  userId: string;
  brandName: string;
  description: string;
  category: string;
  website: string;
  logoUrl: string;
  targetAudience: string;
  brandTone: BrandTone;
  brandPersonality: string;
  preferredLanguage: CampaignLanguage;
  preferredPlatforms: MarketingPlatform[];
  brandColors: BrandColors;
  businessLocation: string;
  ctaStyle: string;
  additionalInstructions: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  userId: string;
  brandId?: string | null;
  productName: string;
  category: string;
  description: string;
  price: number | null;
  currency: string;
  targetAudience: string;
  keyFeatures: string[];
  imageUrl: string;
  productUrl: string;
  additionalInformation: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductAnalysis {
  category: string;
  productType: string;
  packagingStyle: string;
  userProvidedFacts: string[];
  visibleObservations: string[];
  potentialAudience: string[];
  marketingAngles: string[];
  suggestedHighlights: string[];
  analysisDisclaimer: string;
}

export interface CampaignContent {
  campaignTitle: string;
  objective: string;
  productSummary: string;
  headlines: string[];
  hooks: string[];
  facebookAdCopy: string;
  instagramCaption: string;
  shortCaption: string;
  productDescription: string;
  tagline: string;
  callToAction: string;
  creativeBrief: string;
  visualDirection: string;
  hashtags: string[];
  audienceSuggestions: string[];
  videoAdScript: string;
}

export type CampaignSectionKey = keyof CampaignContent;

export interface CampaignSettings {
  specialOffer?: string;
  discount?: string;
  campaignDuration?: string;
  additionalInstructions?: string;
  selectedSections: CampaignSectionKey[];
  editedSections: CampaignSectionKey[];
  isSamplePreview?: boolean;
}

export interface Campaign {
  id: string;
  userId: string;
  brandId?: string | null;
  productId?: string | null;
  productNameSnapshot?: string;
  productImageSnapshot?: string;
  campaignName: string;
  campaignObjective: CampaignObjective;
  platform: MarketingPlatform;
  language: CampaignLanguage;
  brandTone: BrandTone;
  targetAudience: string;
  campaignSettings: CampaignSettings;
  productAnalysis: ProductAnalysis;
  generatedContent: CampaignContent;
  status: "draft" | "saved" | "archived";
  createdAt: string;
  updatedAt: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}
