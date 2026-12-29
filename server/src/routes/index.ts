import { Router, type Request, type Response } from "express";
import { env, serviceStatus } from "../config/env.js";
import { testDatabaseConnection } from "../config/db.js";
import { sendSuccess } from "../utils/apiResponse.js";
import authRoutes from "./auth.routes.js";
import brandsRoutes from "./brands.routes.js";
import productsRoutes from "./products.routes.js";
import campaignsRoutes from "./campaigns.routes.js";
import aiRoutes from "./ai.routes.js";
import accountRoutes from "./account.routes.js";

const router = Router();

router.get("/health", async (_req: Request, res: Response) => {
  const mysqlConnected = await testDatabaseConnection();
  sendSuccess(res, {
    service: "brandora-ai-server",
    status: "ok",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    integrations: {
      database: "mysql",
      mysqlConfigured: serviceStatus.mysqlConfigured,
      mysqlConnected,
      jwtConfigured: serviceStatus.jwtConfigured,
      geminiConfigured: serviceStatus.geminiConfigured,
      geminiModel: env.GEMINI_MODEL,
    },
  });
});

router.use("/auth", authRoutes);
router.use("/brands", brandsRoutes);
router.use("/products", productsRoutes);
router.use("/campaigns", campaignsRoutes);
router.use("/ai", aiRoutes);
router.use("/", accountRoutes);

export default router;
