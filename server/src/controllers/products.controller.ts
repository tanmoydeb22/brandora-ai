import type { NextFunction, Request, Response } from "express";
import * as productsService from "../services/products.service.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function listProductsHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const products = await productsService.listProducts(req.user!.id, {
      search: typeof req.query.search === "string" ? req.query.search : undefined,
      category: typeof req.query.category === "string" ? req.query.category : undefined,
      sort: typeof req.query.sort === "string" ? req.query.sort : undefined,
    });
    sendSuccess(res, products);
  } catch (err) {
    next(err);
  }
}

export async function getProductHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const product = await productsService.getProductById(req.user!.id, String(req.params.id));
    sendSuccess(res, product);
  } catch (err) {
    next(err);
  }
}

export async function createProductHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const product = await productsService.createProduct(req.user!.id, req.body);
    sendSuccess(res, product, 201);
  } catch (err) {
    next(err);
  }
}

export async function updateProductHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const product = await productsService.updateProduct(
      req.user!.id,
      String(req.params.id),
      req.body
    );
    sendSuccess(res, product);
  } catch (err) {
    next(err);
  }
}

export async function deleteProductHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await productsService.deleteProduct(req.user!.id, String(req.params.id));
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}
