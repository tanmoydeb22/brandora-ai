import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { imageUploadMiddleware } from "../middleware/upload.js";
import { profileUpdateSchema } from "../validators/domain.validators.js";
import {
  deleteAccountHandler,
  getDashboardSummaryHandler,
  getProfileHandler,
  updateProfileHandler,
  uploadImageHandler,
} from "../controllers/account.controller.js";

const router = Router();

router.get("/profile", requireAuth, getProfileHandler);
router.put("/profile", requireAuth, validateBody(profileUpdateSchema), updateProfileHandler);
router.delete("/profile", requireAuth, deleteAccountHandler);

router.get("/dashboard/summary", requireAuth, getDashboardSummaryHandler);
router.post(
  "/uploads/image",
  requireAuth,
  imageUploadMiddleware.single("file"),
  uploadImageHandler
);

export default router;
