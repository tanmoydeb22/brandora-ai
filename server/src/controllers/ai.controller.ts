import type { NextFunction, Request, Response } from "express";
import { aiProvider } from "../services/ai/index.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function analyzeProductHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const analysis = await aiProvider.analyzeProduct(req.body);
    sendSuccess(res, analysis, 200, {
      provider: aiProvider.providerName,
      model: aiProvider.modelName,
    });
  } catch (err) {
    next(err);
  }
}

export async function generateCampaignHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const content = await aiProvider.generateCampaign(req.body);
    sendSuccess(res, content, 200, {
      provider: aiProvider.providerName,
      model: aiProvider.modelName,
    });
  } catch (err) {
    next(err);
  }
}

export async function regenerateSectionHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await aiProvider.regenerateSection(req.body);
    sendSuccess(res, result, 200, {
      provider: aiProvider.providerName,
      model: aiProvider.modelName,
    });
  } catch (err) {
    next(err);
  }
}
