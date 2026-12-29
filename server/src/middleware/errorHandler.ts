import type { NextFunction, Request, Response } from "express";
import multer from "multer";
import { ZodError } from "zod";
import { AppError } from "../utils/appError.js";
import { sendError } from "../utils/apiResponse.js";
import { logger } from "../utils/logger.js";
import { env } from "../config/env.js";

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  if (res.headersSent) return;

  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      logger.error(err.message, { code: err.code, path: req.path, method: req.method });
    }
    sendError(res, err.statusCode, err.code, err.message, err.details);
    return;
  }

  if (err instanceof ZodError) {
    sendError(
      res,
      400,
      "VALIDATION_ERROR",
      "Validation failed. Please review your input.",
      err.flatten().fieldErrors
    );
    return;
  }

  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      sendError(
        res,
        413,
        "FILE_TOO_LARGE",
        `Uploaded image exceeds the ${env.MAX_UPLOAD_SIZE_MB} MB size limit.`
      );
      return;
    }
    sendError(res, 400, "UPLOAD_ERROR", err.message);
    return;
  }

  const message = err instanceof Error ? err.message : "An unexpected error occurred.";
  logger.error("Unhandled server error", {
    path: req.path,
    method: req.method,
    error: env.NODE_ENV === "development" ? message : "internal_error",
  });

  sendError(
    res,
    500,
    "INTERNAL_ERROR",
    "Something went wrong on our side. Please try again later."
  );
}
