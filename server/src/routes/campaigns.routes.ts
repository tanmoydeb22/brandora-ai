import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody, validateUuidParam } from "../middleware/validate.js";
import { campaignPayloadSchema } from "../validators/domain.validators.js";
import {
  createCampaignHandler,
  deleteCampaignHandler,
  duplicateCampaignHandler,
  getCampaignHandler,
  listCampaignsHandler,
  updateCampaignHandler,
} from "../controllers/campaigns.controller.js";

const router = Router();

router.use(requireAuth);

router.get("/", listCampaignsHandler);
router.post("/", validateBody(campaignPayloadSchema), createCampaignHandler);
router.get("/:id", validateUuidParam("id"), getCampaignHandler);
router.put("/:id", validateUuidParam("id"), validateBody(campaignPayloadSchema), updateCampaignHandler);
router.post("/:id/duplicate", validateUuidParam("id"), duplicateCampaignHandler);
router.delete("/:id", validateUuidParam("id"), deleteCampaignHandler);

export default router;
