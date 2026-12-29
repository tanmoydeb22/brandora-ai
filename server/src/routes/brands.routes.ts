import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody, validateUuidParam } from "../middleware/validate.js";
import { brandPayloadSchema } from "../validators/domain.validators.js";
import {
  createBrandHandler,
  deleteBrandHandler,
  getBrandHandler,
  listBrandsHandler,
  updateBrandHandler,
} from "../controllers/brands.controller.js";

const router = Router();

router.use(requireAuth);

router.get("/", listBrandsHandler);
router.post("/", validateBody(brandPayloadSchema), createBrandHandler);
router.get("/:id", validateUuidParam("id"), getBrandHandler);
router.put("/:id", validateUuidParam("id"), validateBody(brandPayloadSchema), updateBrandHandler);
router.delete("/:id", validateUuidParam("id"), deleteBrandHandler);

export default router;
