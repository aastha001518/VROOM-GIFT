import { Router } from "express";
import {
  listMerchandise,
  getMerchandiseItem,
  addMerchandiseItem,
} from "../controllers/merchandiseController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listMerchandise);
router.get("/:id", getMerchandiseItem);
router.post("/", protect, addMerchandiseItem);

export default router;
