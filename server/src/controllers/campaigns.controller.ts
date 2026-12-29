import type { NextFunction, Request, Response } from "express";
import * as campaignsService from "../services/campaigns.service.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function listCampaignsHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const campaigns = await campaignsService.listCampaigns(req.user!.id, {
      search: typeof req.query.search === "string" ? req.query.search : undefined,
      platform: typeof req.query.platform === "string" ? req.query.platform : undefined,
      productId: typeof req.query.productId === "string" ? req.query.productId : undefined,
      dateFrom: typeof req.query.dateFrom === "string" ? req.query.dateFrom : undefined,
      sort: typeof req.query.sort === "string" ? req.query.sort : undefined,
    });
    sendSuccess(res, campaigns);
  } catch (err) {
    next(err);
  }
}

export async function getCampaignHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const campaign = await campaignsService.getCampaignById(req.user!.id, String(req.params.id));
    sendSuccess(res, campaign);
  } catch (err) {
    next(err);
  }
}

export async function createCampaignHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const campaign = await campaignsService.createCampaign(req.user!.id, req.body);
    sendSuccess(res, campaign, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateCampaignHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const campaign = await campaignsService.updateCampaign(
      req.user!.id,
      String(req.params.id),
      req.body
    );
    sendSuccess(res, campaign);
  } catch (err) {
    next(err);
  }
}

export async function duplicateCampaignHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const campaign = await campaignsService.duplicateCampaign(req.user!.id, String(req.params.id));
    sendSuccess(res, campaign, 201);
  } catch (err) {
    next(err);
  }
}

export async function deleteCampaignHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await campaignsService.deleteCampaign(req.user!.id, String(req.params.id));
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}
