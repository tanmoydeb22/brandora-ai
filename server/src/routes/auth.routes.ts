import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import {
  changePasswordRequestSchema,
  forgotPasswordRequestSchema,
  resetPasswordRequestSchema,
  signInRequestSchema,
  signUpRequestSchema,
} from "../validators/domain.validators.js";
import {
  changePasswordHandler,
  forgotPasswordHandler,
  meHandler,
  resetPasswordHandler,
  signInHandler,
  signUpHandler,
} from "../controllers/auth.controller.js";

const router = Router();

router.post("/signup", validateBody(signUpRequestSchema), signUpHandler);
router.post("/signin", validateBody(signInRequestSchema), signInHandler);
router.get("/me", requireAuth, meHandler);
router.post("/forgot-password", validateBody(forgotPasswordRequestSchema), forgotPasswordHandler);
router.post("/reset-password", validateBody(resetPasswordRequestSchema), resetPasswordHandler);
router.post(
  "/change-password",
  requireAuth,
  validateBody(changePasswordRequestSchema),
  changePasswordHandler
);

export default router;
