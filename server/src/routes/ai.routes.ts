import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { aiRateLimiter } from "../middleware/rateLimit.js";
import { validateBody } from "../middleware/validate.js";
import {
  analyzeProductRequestSchema,
  generateCampaignRequestSchema,
  regenerateSectionRequestSchema,
} from "../validators/domain.validators.js";
import {
  analyzeProductHandler,
  generateCampaignHandler,
  regenerateSectionHandler,
} from "../controllers/ai.controller.js";

const router = Router();

router.use(requireAuth);
router.use(aiRateLimiter);

router.post("/analyze-product", validateBody(analyzeProductRequestSchema), analyzeProductHandler);
router.post(
  "/generate-campaign",
  validateBody(generateCampaignRequestSchema),
  generateCampaignHandler
);
router.post(
  "/regenerate-section",
  validateBody(regenerateSectionRequestSchema),
  regenerateSectionHandler
);

export default router;
