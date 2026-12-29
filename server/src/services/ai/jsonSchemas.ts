import type { CampaignSectionKey } from "../../validators/domain.validators.js";

export const ARRAY_SECTION_KEYS = new Set<CampaignSectionKey>([
  "headlines",
  "hooks",
  "hashtags",
  "audienceSuggestions",
]);

export const PRODUCT_ANALYSIS_JSON_SCHEMA = {
  type: "object",
  properties: {
    category: { type: "string", description: "Primary product category." },
    productType: { type: "string", description: "Specific product type." },
    packagingStyle: {
      type: "string",
      description: "Visible packaging or presentation style, or 'Not visible' if no image.",
    },
    userProvidedFacts: {
      type: "array",
      items: { type: "string" },
      description: "Verified facts explicitly provided by the user.",
    },
    visibleObservations: {
      type: "array",
      items: { type: "string" },
      description: "Strictly visible traits observed in the image without guessing unseen specs.",
    },
    potentialAudience: {
      type: "array",
      items: { type: "string" },
      description: "Suggested audience segments suited to this product.",
    },
    marketingAngles: {
      type: "array",
      items: { type: "string" },
      description: "Actionable marketing angles grounded in user facts and visual style.",
    },
    suggestedHighlights: {
      type: "array",
      items: { type: "string" },
      description: "Creative recommendations for showcasing the product.",
    },
    analysisDisclaimer: {
      type: "string",
      description: "Short note clarifying facts vs. AI suggestions.",
    },
  },
  required: [
    "category",
    "productType",
    "packagingStyle",
    "userProvidedFacts",
    "visibleObservations",
    "potentialAudience",
    "marketingAngles",
    "suggestedHighlights",
    "analysisDisclaimer",
  ],
};

export const CAMPAIGN_CONTENT_JSON_SCHEMA = {
  type: "object",
  properties: {
    campaignTitle: { type: "string" },
    objective: { type: "string" },
    productSummary: { type: "string" },
    headlines: { type: "array", items: { type: "string" } },
    hooks: { type: "array", items: { type: "string" } },
    facebookAdCopy: { type: "string" },
    instagramCaption: { type: "string" },
    shortCaption: { type: "string" },
    productDescription: { type: "string" },
    tagline: { type: "string" },
    callToAction: { type: "string" },
    creativeBrief: { type: "string" },
    visualDirection: { type: "string" },
    hashtags: { type: "array", items: { type: "string" } },
    audienceSuggestions: { type: "array", items: { type: "string" } },
    videoAdScript: { type: "string" },
  },
  required: [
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
  ],
};

export function buildSingleSectionJsonSchema(sectionKey: CampaignSectionKey) {
  const isArray = ARRAY_SECTION_KEYS.has(sectionKey);
  return {
    type: "object",
    properties: {
      value: isArray
        ? { type: "array", items: { type: "string" } }
        : { type: "string" },
    },
    required: ["value"],
  };
}
