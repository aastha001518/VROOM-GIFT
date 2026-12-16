import { Router } from "express";
import {
  listMerchandise,
  getMerchandiseItem,
  addMerchandiseItem,
} from "../controllers/merchandiseController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listMerchandise);
router.get("/:id", getMerchandiseItem);
router.post("/", protect, authorize("admin"), addMerchandiseItem);

export default router;
