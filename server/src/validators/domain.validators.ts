import { z } from "zod";

export const platformEnum = z.enum([
  "Facebook",
  "Instagram",
  "TikTok",
  "General E-commerce",
  "Multiple Platforms",
]);

export const objectiveEnum = z.enum([
  "Product Awareness",
  "Sales Conversion",
  "Engagement",
  "New Product Launch",
  "Seasonal Campaign",
  "Brand Awareness",
]);

export const toneEnum = z.enum([
  "Professional",
  "Friendly",
  "Luxury",
  "Minimal",
  "Playful",
  "Bold",
  "Emotional",
  "Persuasive",
]);

export const languageEnum = z.enum([
  "English",
  "Bangla",
  "Banglish",
  "Bilingual Bangla + English",
]);

export const campaignSectionKeyEnum = z.enum([
  "campaignTitle",
  "objective",
  "productSummary",
  "headlines",
  "hooks",
  "facebookAdCopy",
  "instagramCaption",
  "shortCaption",
  "productDescription",
  "tagline",
  "callToAction",
  "creativeBrief",
  "visualDirection",
  "hashtags",
  "audienceSuggestions",
  "videoAdScript",
]);

const optionalUrl = z
  .string()
  .trim()
  .max(1000)
  .refine((val) => !val || /^https?:\/\/.+/.test(val), {
    message: "Must be a valid http(s) URL.",
  })
  .optional()
  .default("");

export const brandPayloadSchema = z.object({
  brandName: z.string().trim().min(1, "Brand name is required.").max(160),
  description: z.string().trim().max(1500).optional().default(""),
  category: z.string().trim().max(120).optional().default(""),
  website: optionalUrl,
  logoUrl: z.string().trim().max(2_000_000).optional().default(""),
  targetAudience: z.string().trim().max(600).optional().default(""),
  brandTone: toneEnum.optional().default("Friendly"),
  brandPersonality: z.string().trim().max(400).optional().default(""),
  preferredLanguage: languageEnum.optional().default("English"),
  preferredPlatforms: z.array(platformEnum).optional().default([]),
  brandColors: z
    .object({
      primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/).default("#635BFF"),
      secondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/).default("#171329"),
      accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/).default("#D946EF"),
    })
    .optional()
    .default({ primary: "#635BFF", secondary: "#171329", accent: "#D946EF" }),
  businessLocation: z.string().trim().max(160).optional().default(""),
  ctaStyle: z.string().trim().max(300).optional().default(""),
  additionalInstructions: z.string().trim().max(1500).optional().default(""),
});

export const productPayloadSchema = z.object({
  brandId: z.string().uuid().nullable().optional().default(null),
  productName: z.string().trim().min(1, "Product name is required.").max(200),
  category: z.string().trim().max(120).optional().default(""),
  description: z.string().trim().max(2500).optional().default(""),
  price: z.number().nonnegative().nullable().optional().default(null),
  currency: z.string().trim().min(1).max(10).optional().default("BDT"),
  targetAudience: z.string().trim().max(400).optional().default(""),
  keyFeatures: z.array(z.string().trim().min(1).max(300)).max(25).optional().default([]),
  imageUrl: z.string().trim().max(7_500_000).optional().default(""),
  productUrl: optionalUrl,
  additionalInformation: z.string().trim().max(1500).optional().default(""),
});

export const productAnalysisSchema = z.object({
  category: z.string().default(""),
  productType: z.string().default(""),
  packagingStyle: z.string().default(""),
  userProvidedFacts: z.array(z.string()).default([]),
  visibleObservations: z.array(z.string()).default([]),
  potentialAudience: z.array(z.string()).default([]),
  marketingAngles: z.array(z.string()).default([]),
  suggestedHighlights: z.array(z.string()).default([]),
  analysisDisclaimer: z
    .string()
    .default("Distinguishes user-provided facts from visible observations and AI suggestions."),
});

export const campaignContentSchema = z.object({
  campaignTitle: z.string().default(""),
  objective: z.string().default(""),
  productSummary: z.string().default(""),
  headlines: z.array(z.string()).default([]),
  hooks: z.array(z.string()).default([]),
  facebookAdCopy: z.string().default(""),
  instagramCaption: z.string().default(""),
  shortCaption: z.string().default(""),
  productDescription: z.string().default(""),
  tagline: z.string().default(""),
  callToAction: z.string().default(""),
  creativeBrief: z.string().default(""),
  visualDirection: z.string().default(""),
  hashtags: z.array(z.string()).default([]),
  audienceSuggestions: z.array(z.string()).default([]),
  videoAdScript: z.string().default(""),
});

export const campaignPayloadSchema = z.object({
  brandId: z.string().uuid().nullable().optional().default(null),
  productId: z.string().uuid().nullable().optional().default(null),
  campaignName: z.string().trim().min(1, "Campaign name is required.").max(200),
  campaignObjective: objectiveEnum,
  platform: platformEnum,
  language: languageEnum.optional().default("English"),
  brandTone: toneEnum.optional().default("Friendly"),
  targetAudience: z.string().trim().max(400).optional().default("General"),
  campaignSettings: z
    .object({
      specialOffer: z.string().max(400).optional(),
      discount: z.string().max(200).optional(),
      campaignDuration: z.string().max(120).optional(),
      additionalInstructions: z.string().max(1500).optional(),
      selectedSections: z.array(campaignSectionKeyEnum).default([]),
      editedSections: z.array(campaignSectionKeyEnum).default([]),
      productNameSnapshot: z.string().max(200).optional(),
      productImageSnapshot: z.string().max(7_500_000).optional(),
    })
    .optional()
    .default({ selectedSections: [], editedSections: [] }),
  productAnalysis: productAnalysisSchema.optional().default({
    category: "",
    productType: "",
    packagingStyle: "",
    userProvidedFacts: [],
    visibleObservations: [],
    potentialAudience: [],
    marketingAngles: [],
    suggestedHighlights: [],
    analysisDisclaimer: "",
  }),
  generatedContent: campaignContentSchema,
  status: z.enum(["draft", "saved", "archived"]).optional().default("saved"),
});

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required.").max(120).optional(),
  preferences: z
    .object({
      preferredLanguage: languageEnum.optional(),
      defaultBrandId: z.string().uuid().nullable().optional(),
      defaultPlatform: platformEnum.optional(),
      defaultBrandTone: toneEnum.optional(),
      defaultAudience: z.string().trim().max(120).optional(),
      defaultContentStyle: z.string().trim().max(300).optional(),
      theme: z.enum(["light", "dark", "system"]).optional(),
    })
    .optional(),
});

export const analyzeProductRequestSchema = z.object({
  productName: z.string().trim().min(1, "Product name is required.").max(200),
  category: z.string().trim().max(120).optional().default(""),
  description: z.string().trim().max(2500).optional().default(""),
  price: z.number().nonnegative().nullable().optional().default(null),
  currency: z.string().trim().max(10).optional().default("BDT"),
  targetAudience: z.string().trim().max(400).optional().default(""),
  keyFeatures: z.array(z.string().trim().max(300)).max(25).optional().default([]),
  additionalInformation: z.string().trim().max(1500).optional().default(""),
  image: z.string().trim().max(7_500_000).optional().default(""),
});

export const generateCampaignRequestSchema = z.object({
  product: analyzeProductRequestSchema,
  productAnalysis: productAnalysisSchema.optional(),
  brandProfile: brandPayloadSchema.partial().nullable().optional(),
  platform: platformEnum,
  objective: objectiveEnum,
  brandTone: toneEnum,
  language: languageEnum,
  targetAudience: z.string().trim().min(1).max(400),
  campaignName: z.string().trim().max(200).optional().default(""),
  specialOffer: z.string().trim().max(400).optional().default(""),
  discount: z.string().trim().max(200).optional().default(""),
  campaignDuration: z.string().trim().max(120).optional().default(""),
  additionalInstructions: z.string().trim().max(1500).optional().default(""),
  selectedSections: z.array(campaignSectionKeyEnum).min(1).optional(),
});

export const regenerateSectionRequestSchema = z.object({
  sectionKey: campaignSectionKeyEnum,
  refinementInstruction: z.string().trim().max(800).optional().default(""),
  product: analyzeProductRequestSchema,
  brandProfile: brandPayloadSchema.partial().nullable().optional(),
  platform: platformEnum,
  objective: objectiveEnum,
  brandTone: toneEnum,
  language: languageEnum,
  targetAudience: z.string().trim().min(1).max(400),
  existingContent: campaignContentSchema,
});

export const signUpRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(150),
  email: z.string().trim().email("Enter a valid email address.").max(255),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128)
    .regex(/[A-Za-z]/, "Password must contain at least one letter.")
    .regex(/[0-9]/, "Password must contain at least one number."),
});

export const signInRequestSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export const forgotPasswordRequestSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export const resetPasswordRequestSchema = z.object({
  token: z.string().trim().min(16, "Reset token is required."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128)
    .regex(/[A-Za-z]/, "Password must contain at least one letter.")
    .regex(/[0-9]/, "Password must contain at least one number."),
});

export const changePasswordRequestSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required."),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters.")
    .max(128)
    .regex(/[A-Za-z]/, "New password must contain at least one letter.")
    .regex(/[0-9]/, "New password must contain at least one number."),
});

export type BrandPayload = z.infer<typeof brandPayloadSchema>;
export type ProductPayload = z.infer<typeof productPayloadSchema>;
export type CampaignPayload = z.infer<typeof campaignPayloadSchema>;
export type ProfileUpdatePayload = z.infer<typeof profileUpdateSchema>;
export type AnalyzeProductInput = z.infer<typeof analyzeProductRequestSchema>;
export type GenerateCampaignInput = z.infer<typeof generateCampaignRequestSchema>;
export type RegenerateSectionInput = z.infer<typeof regenerateSectionRequestSchema>;
export type ProductAnalysisDTO = z.infer<typeof productAnalysisSchema>;
export type CampaignContentDTO = z.infer<typeof campaignContentSchema>;
export type CampaignSectionKey = z.infer<typeof campaignSectionKeyEnum>;
