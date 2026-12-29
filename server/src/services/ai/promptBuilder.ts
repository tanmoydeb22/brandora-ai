import type {
  AnalyzeProductInput,
  GenerateCampaignInput,
  RegenerateSectionInput,
} from "../../validators/domain.validators.js";

export const BRANDORA_SYSTEM_INSTRUCTION = `You are Brandora AI, a senior marketing strategist, brand copywriter, and e-commerce creative director.
You help small businesses, online sellers (especially Bangladesh-based and international D2C brands), and creators transform product information and images into structured, high-converting marketing campaigns.

STRICT ACCURACY & ANTI-HALLUCINATION RULES:
1. NEVER invent ingredients, materials, certifications, dermatologist/medical approvals, lab results, clinical benefits, warranties, guarantees, delivery timeframes, customer reviews, or technical specifications that were not explicitly provided by the user.
2. Clearly distinguish between:
   - User-provided facts
   - Visible observations from the image (color, shape, silhouette, packaging appearance)
   - AI-generated marketing suggestions
3. Return ONLY valid plain text inside the JSON schema fields. Never include HTML tags or scripts.
4. Respect language preferences authentically:
   - "English": Crisp, modern commercial English.
   - "Bangla": Natural, contemporary Bengali script (বাংলা) suitable for real Bangladeshi online shoppers — avoid stiff literal translations.
   - "Banglish": Natural conversational Romanized Bangla mixed lightly with common English shopping words (as used by Bangladeshi Facebook/Instagram stores).
   - "Bilingual Bangla + English": Thoughtful blend of natural Bengali script and English so both emotional hook and product clarity shine.`;

export function buildProductAnalysisPrompt(input: AnalyzeProductInput, hasImage: boolean): string {
  const priceText =
    input.price !== null && input.price !== undefined
      ? `${input.price} ${input.currency || "BDT"}`
      : "Not provided";

  return `Analyze the following product ${hasImage ? "using BOTH the attached image and the user-provided details" : "using the user-provided details (no image attached)"}.

USER-PROVIDED PRODUCT DETAILS:
- Product Name: ${input.productName}
- Category: ${input.category || "Not provided"}
- Description: ${input.description || "Not provided"}
- Price: ${priceText}
- Target Audience: ${input.targetAudience || "Not provided"}
- Key Features: ${input.keyFeatures.length > 0 ? input.keyFeatures.join("; ") : "None listed"}
- Additional Information: ${input.additionalInformation || "None"}

INSTRUCTIONS:
- Populate "userProvidedFacts" strictly from the details above.
- Populate "visibleObservations" strictly from what is visibly observable in the image (or note "No product image was uploaded for visual inspection." if no image is attached).
- Populate "potentialAudience", "marketingAngles", and "suggestedHighlights" as clearly framed creative suggestions.
- Do NOT fabricate unstated specs, ingredients, certifications, or guarantees.
- Return JSON matching the required schema.`;
}

export function buildCampaignGenerationPrompt(
  input: GenerateCampaignInput,
  hasImage: boolean
): string {
  const { product, productAnalysis, brandProfile } = input;
  const priceText =
    product.price !== null && product.price !== undefined
      ? `${product.price} ${product.currency || "BDT"}`
      : "Not specified";

  const brandContext = brandProfile
    ? `BRAND MEMORY (PERSISTENT BRAND IDENTITY):
- Brand Name: ${brandProfile.brandName || "Not specified"}
- Brand Category: ${brandProfile.category || "Not specified"}
- Brand Description: ${brandProfile.description || "Not specified"}
- Brand Tone: ${brandProfile.brandTone || input.brandTone}
- Brand Personality: ${brandProfile.brandPersonality || "Not specified"}
- Business Location: ${brandProfile.businessLocation || "Not specified"}
- Preferred CTA Style: ${brandProfile.ctaStyle || "Not specified"}
- Brand Guardrails: ${brandProfile.additionalInstructions || "None"}`
    : "BRAND MEMORY: No saved brand profile provided; follow the selected campaign tone and settings.";

  const analysisContext = productAnalysis
    ? `PRIOR PRODUCT ANALYSIS:
- Category/Type: ${productAnalysis.category} / ${productAnalysis.productType}
- Packaging Style: ${productAnalysis.packagingStyle}
- Verified User Facts: ${productAnalysis.userProvidedFacts.join("; ") || "None"}
- Visible Observations: ${productAnalysis.visibleObservations.join("; ") || "None"}
- Marketing Angles: ${productAnalysis.marketingAngles.join("; ") || "None"}`
    : "";

  return `Create a complete, cohesive, ready-to-use marketing campaign package for this product${hasImage ? " (product image attached)" : ""}.

${brandContext}

PRODUCT DETAILS:
- Product Name: ${product.productName}
- Category: ${product.category || "General"}
- Description: ${product.description || "Not provided"}
- Price: ${priceText}
- Target Audience: ${product.targetAudience || input.targetAudience}
- Key Features: ${product.keyFeatures.join("; ") || "None listed"}
- Additional Info: ${product.additionalInformation || "None"}

${analysisContext}

CAMPAIGN CONFIGURATION:
- Campaign Name: ${input.campaignName || `${product.productName} Campaign`}
- Primary Platform: ${input.platform}
- Objective: ${input.objective}
- Brand Tone: ${input.brandTone}
- Output Language: ${input.language}
- Target Audience: ${input.targetAudience}
- Special Offer: ${input.specialOffer || "None"}
- Discount: ${input.discount || "None"}
- Duration: ${input.campaignDuration || "Not specified"}
- Additional Instructions: ${input.additionalInstructions || "None"}

QUALITY REQUIREMENTS:
- Provide 3–4 strong options for "headlines" and 3–4 scroll-stopping options for "hooks".
- Make "facebookAdCopy" structured for Facebook conversion/engagement with clean line breaks and clear CTA.
- Make "instagramCaption" aesthetic and engaging for Instagram feed/carousels.
- Make "shortCaption" punchy (1–2 lines) for Stories, Reels, or quick boosts.
- Provide 6–10 relevant "hashtags" starting with #.
- Provide 3–4 actionable "audienceSuggestions".
- Write a practical 15-second timed "videoAdScript" ([0–3s], [3–8s], [8–12s], [12–15s]).
- Never fabricate unstated claims, ingredients, discounts, or certifications.
- Return JSON matching the exact schema.`;
}

export function buildSectionRegenerationPrompt(input: RegenerateSectionInput): string {
  const brandLine = input.brandProfile?.brandName
    ? `${input.brandProfile.brandName} (Tone: ${input.brandTone}, CTA Style: ${input.brandProfile.ctaStyle || "Standard"})`
    : `Tone: ${input.brandTone}`;

  return `Regenerate ONLY the "${input.sectionKey}" section of an existing Brandora AI marketing campaign.

BRAND & CAMPAIGN CONTEXT:
- Brand: ${brandLine}
- Product: ${input.product.productName} (${input.product.category || "General"})
- Verified Product Description: ${input.product.description || "Not provided"}
- Verified Features: ${input.product.keyFeatures.join("; ") || "None listed"}
- Platform: ${input.platform}
- Objective: ${input.objective}
- Language: ${input.language}
- Target Audience: ${input.targetAudience}

CURRENT VALUE OF "${input.sectionKey}":
${JSON.stringify(input.existingContent[input.sectionKey])}

USER REFINEMENT INSTRUCTION:
${input.refinementInstruction || "Create a fresh, compelling alternative that stays consistent with the brand tone and verified product facts."}

RULES:
- Keep all facts strictly grounded in the product information above.
- Output in ${input.language}.
- Return ONLY JSON with a single "value" property matching the expected string or string[] type.`;
}
