import express, { type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import apiRoutes from "./routes/index.js";
import { apiRateLimiter } from "./middleware/rateLimit.js";
import { requestTimeout } from "./middleware/timeout.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { sendError } from "./utils/apiResponse.js";
import { UPLOADS_ROOT } from "./utils/imageValidator.js";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );
  app.use(
    cors({
      origin: env.CLIENT_URL,
      credentials: true,
    })
  );
  app.use(express.json({ limit: "10mb" }));
  app.use(requestTimeout(90_000));

  // Serve locally uploaded product images & brand logos safely
  app.use(
    "/uploads",
    express.static(UPLOADS_ROOT, {
      dotfiles: "deny",
      fallthrough: false,
      maxAge: "1d",
    })
  );

  app.use("/api", apiRateLimiter, apiRoutes);

  app.use((_req: Request, res: Response) => {
    sendError(res, 404, "NOT_FOUND", "Requested API endpoint does not exist.");
  });

  app.use(errorHandler);

  return app;
}
