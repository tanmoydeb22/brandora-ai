import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";
import { AppError } from "../utils/appError.js";

export function validateBody<T extends ZodTypeAny>(schema: T) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return next(
        new AppError(
          "Validation failed. Please check your input fields.",
          400,
          "VALIDATION_ERROR",
          parsed.error.flatten().fieldErrors
        )
      );
    }
    req.body = parsed.data;
    return next();
  };
}

export function validateUuidParam(paramName = "id") {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return (req: Request, _res: Response, next: NextFunction) => {
    const value = req.params[paramName];
    if (typeof value !== "string" || !uuidRegex.test(value)) {
      return next(new AppError(`Invalid ${paramName} format.`, 400, "INVALID_ID"));
    }
    return next();
  };
}
