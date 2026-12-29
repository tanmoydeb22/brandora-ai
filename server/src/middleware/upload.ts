import multer from "multer";
import { env } from "../config/env.js";
import { ALLOWED_IMAGE_MIMES } from "../utils/imageValidator.js";
import { AppError } from "../utils/appError.js";

export const imageUploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: env.MAX_UPLOAD_SIZE_MB * 1024 * 1024,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    if ((ALLOWED_IMAGE_MIMES as readonly string[]).includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new AppError(
          "Unsupported file type. Only JPEG, PNG, and WebP images are allowed.",
          400,
          "INVALID_IMAGE_TYPE"
        )
      );
    }
  },
});
