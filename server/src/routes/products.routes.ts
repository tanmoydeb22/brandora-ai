import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { validateBody, validateUuidParam } from "../middleware/validate.js";
import { productPayloadSchema } from "../validators/domain.validators.js";
import {
  createProductHandler,
  deleteProductHandler,
  getProductHandler,
  listProductsHandler,
  updateProductHandler,
} from "../controllers/products.controller.js";

const router = Router();

router.use(requireAuth);

router.get("/", listProductsHandler);
router.post("/", validateBody(productPayloadSchema), createProductHandler);
router.get("/:id", validateUuidParam("id"), getProductHandler);
router.put("/:id", validateUuidParam("id"), validateBody(productPayloadSchema), updateProductHandler);
router.delete("/:id", validateUuidParam("id"), deleteProductHandler);

export default router;
