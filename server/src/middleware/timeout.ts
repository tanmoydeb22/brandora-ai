import type { NextFunction, Request, Response } from "express";
import { sendError } from "../utils/apiResponse.js";

export function requestTimeout(ms = 65_000) {
  return (req: Request, res: Response, next: NextFunction) => {
    const timer = setTimeout(() => {
      if (!res.headersSent) {
        sendError(
          res,
          504,
          "REQUEST_TIMEOUT",
          "The request took too long to complete. Please try again."
        );
      }
    }, ms);

    res.on("finish", () => clearTimeout(timer));
    res.on("close", () => clearTimeout(timer));
    next();
  };
}
