import { Router } from "express";
import {
  listMerchandise,
  getMerchandiseItem,
  addMerchandiseItem,
  editMerchandiseItem,
  removeMerchandiseItem,
  uploadMerchandiseImage,
} from "../controllers/merchandiseController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { uploadMerchImage } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.get("/", listMerchandise);
router.get("/:id", getMerchandiseItem);
router.post("/", protect, authorize("admin"), addMerchandiseItem);
router.put("/:id", protect, authorize("admin"), editMerchandiseItem);
router.delete("/:id", protect, authorize("admin"), removeMerchandiseItem);
router.put(
  "/:id/image",
  protect,
  authorize("admin"),
  uploadMerchImage,
  checkFileSignature,
  uploadMerchandiseImage
);

export default router;
