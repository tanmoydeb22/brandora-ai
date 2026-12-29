import type { NextFunction, Request, Response } from "express";
import * as brandsService from "../services/brands.service.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function listBrandsHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const brands = await brandsService.listBrands(req.user!.id);
    sendSuccess(res, brands);
  } catch (err) {
    next(err);
  }
}

export async function getBrandHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const brand = await brandsService.getBrandById(req.user!.id, String(req.params.id));
    sendSuccess(res, brand);
  } catch (err) {
    next(err);
  }
}

export async function createBrandHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const brand = await brandsService.createBrand(req.user!.id, req.body);
    sendSuccess(res, brand, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateBrandHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const brand = await brandsService.updateBrand(req.user!.id, String(req.params.id), req.body);
    sendSuccess(res, brand);
  } catch (err) {
    next(err);
  }
}

export async function deleteBrandHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await brandsService.deleteBrand(req.user!.id, String(req.params.id));
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}
