import { env } from "../../config/env.js";
import type { AIProvider } from "./aiProvider.interface.js";
import { GeminiAIProvider } from "./gemini.provider.js";

/**
 * Modular AI provider registry.
 * Additional providers (OpenAI, Anthropic, etc.) can be added here without
 * modifying Express routes or controllers.
 */
export const aiProvider: AIProvider = new GeminiAIProvider(env.GEMINI_MODEL);
