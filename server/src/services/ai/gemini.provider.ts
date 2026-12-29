import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { env, serviceStatus } from "../../config/env.js";
import { AppError } from "../../utils/appError.js";
import { resolveProductImageForAI } from "../../utils/imageValidator.js";
import { logger } from "../../utils/logger.js";
import {
  campaignContentSchema,
  productAnalysisSchema,
  type AnalyzeProductInput,
  type CampaignContentDTO,
  type GenerateCampaignInput,
  type ProductAnalysisDTO,
  type RegenerateSectionInput,
} from "../../validators/domain.validators.js";
import type { AIProvider, RegeneratedSectionResult } from "./aiProvider.interface.js";
import {
  ARRAY_SECTION_KEYS,
  buildSingleSectionJsonSchema,
  CAMPAIGN_CONTENT_JSON_SCHEMA,
  PRODUCT_ANALYSIS_JSON_SCHEMA,
} from "./jsonSchemas.js";
import {
  BRANDORA_SYSTEM_INSTRUCTION,
  buildCampaignGenerationPrompt,
  buildProductAnalysisPrompt,
  buildSectionRegenerationPrompt,
} from "./promptBuilder.js";

function extractJsonPayload(rawText: string | null | undefined): unknown {
  if (!rawText || !rawText.trim()) {
    throw new AppError(
      "AI model returned an empty response. Please try again.",
      502,
      "AI_EMPTY_RESPONSE"
    );
  }
  const trimmed = rawText.trim();
  const withoutFences = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(withoutFences);
  } catch {
    const firstBrace = withoutFences.indexOf("{");
    const lastBrace = withoutFences.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(withoutFences.slice(firstBrace, lastBrace + 1));
      } catch {
        // fall through
      }
    }
    throw new AppError(
      "AI returned a malformed response that could not be parsed. Please retry.",
      502,
      "AI_MALFORMED_RESPONSE"
    );
  }
}

export class GeminiAIProvider implements AIProvider {
  public readonly providerName = "google-gemini";
  public readonly modelName: string;
  private client: GoogleGenAI | null = null;

  constructor(modelName = env.GEMINI_MODEL) {
    this.modelName = modelName;
  }

  private getClient(): GoogleGenAI {
    if (!serviceStatus.geminiConfigured) {
      throw new AppError(
        "Gemini API key is not configured on the server. Add GEMINI_API_KEY to server/.env.",
        503,
        "AI_NOT_CONFIGURED"
      );
    }
    if (!this.client) {
      this.client = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
    }
    return this.client;
  }

  private async runStructuredInteraction(
    promptText: string,
    schema: Record<string, unknown>,
    imageInput?: string
  ): Promise<unknown> {
    const client = this.getClient();
    const parsedImage = imageInput
      ? await resolveProductImageForAI(imageInput, env.MAX_UPLOAD_SIZE_MB)
      : null;

    const input = parsedImage
      ? [
          { type: "text" as const, text: promptText },
          {
            type: "image" as const,
            data: parsedImage.base64,
            mime_type: parsedImage.mimeType,
          },
        ]
      : promptText;

    try {
      const interaction = await client.interactions.create({
        model: this.modelName,
        system_instruction: BRANDORA_SYSTEM_INSTRUCTION,
        input,
        store: false,
        generation_config: {
          thinking_level: "minimal",
          max_output_tokens: 4096,
        },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema,
        },
      });

      return extractJsonPayload(interaction.output_text);
    } catch (err) {
      if (err instanceof AppError) throw err;
      const errMsg = err instanceof Error ? err.message : "Gemini API call failed";
      logger.error("Gemini interaction failed", {
        model: this.modelName,
        error: errMsg,
      });
      throw new AppError(
        "AI generation service encountered an error. Please try again in a moment.",
        502,
        "AI_PROVIDER_ERROR"
      );
    }
  }

  public async analyzeProduct(input: AnalyzeProductInput): Promise<ProductAnalysisDTO> {
    const hasImage = Boolean(input.image?.trim());
    const prompt = buildProductAnalysisPrompt(input, hasImage);
    const raw = await this.runStructuredInteraction(
      prompt,
      PRODUCT_ANALYSIS_JSON_SCHEMA,
      input.image
    );

    const parsed = productAnalysisSchema.safeParse(raw);
    if (!parsed.success) {
      logger.warn("Gemini product analysis schema mismatch", {
        issues: parsed.error.issues.map((i) => i.path.join(".")),
      });
      throw new AppError(
        "AI product analysis returned unexpected fields. Please try again.",
        502,
        "AI_SCHEMA_VALIDATION_ERROR"
      );
    }
    return parsed.data;
  }

  public async generateCampaign(input: GenerateCampaignInput): Promise<CampaignContentDTO> {
    const hasImage = Boolean(input.product.image?.trim());
    const prompt = buildCampaignGenerationPrompt(input, hasImage);
    const raw = await this.runStructuredInteraction(
      prompt,
      CAMPAIGN_CONTENT_JSON_SCHEMA,
      input.product.image
    );

    const parsed = campaignContentSchema.safeParse(raw);
    if (!parsed.success) {
      logger.warn("Gemini campaign content schema mismatch", {
        issues: parsed.error.issues.map((i) => i.path.join(".")),
      });
      throw new AppError(
        "AI campaign output returned unexpected fields. Please try again.",
        502,
        "AI_SCHEMA_VALIDATION_ERROR"
      );
    }
    return parsed.data;
  }

  public async regenerateSection(input: RegenerateSectionInput): Promise<RegeneratedSectionResult> {
    const prompt = buildSectionRegenerationPrompt(input);
    const schema = buildSingleSectionJsonSchema(input.sectionKey);
    const raw = await this.runStructuredInteraction(prompt, schema);

    const isArray = ARRAY_SECTION_KEYS.has(input.sectionKey);
    const validator = z.object({
      value: isArray ? z.array(z.string()) : z.string(),
    });

    const parsed = validator.safeParse(raw);
    if (!parsed.success) {
      throw new AppError(
        "AI section regeneration returned an invalid structure. Please try again.",
        502,
        "AI_SCHEMA_VALIDATION_ERROR"
      );
    }

    return {
      sectionKey: input.sectionKey,
      value: parsed.data.value,
    };
  }
}
