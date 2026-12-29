import type { NextFunction, Request, Response } from "express";
import * as profileService from "../services/profile.service.js";
import * as dashboardService from "../services/dashboard.service.js";
import { uploadUserImage, type UploadBucket } from "../services/uploads.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { AppError } from "../utils/appError.js";

export async function getProfileHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const profile = await profileService.getProfile(req.user!.id);
    sendSuccess(res, profile);
  } catch (err) {
    next(err);
  }
}

export async function updateProfileHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const profile = await profileService.updateProfile(req.user!.id, req.body);
    sendSuccess(res, profile);
  } catch (err) {
    next(err);
  }
}

export async function deleteAccountHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await profileService.deleteAccount(req.user!.id);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

export async function getDashboardSummaryHandler(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const summary = await dashboardService.getDashboardSummary(req.user!.id);
    sendSuccess(res, summary);
  } catch (err) {
    next(err);
  }
}

export async function uploadImageHandler(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.file) {
      throw new AppError("No image file provided in 'file' field.", 400, "MISSING_FILE");
    }
    const rawBucket = typeof req.body?.bucket === "string" ? req.body.bucket : "product-images";
    const bucket: UploadBucket = rawBucket === "brand-logos" ? "brand-logos" : "product-images";

    const result = await uploadUserImage(req.user!.id, req.file.buffer, bucket);
    sendSuccess(res, result, 201);
  } catch (err) {
    next(err);
  }
}
