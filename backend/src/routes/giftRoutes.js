import { Router } from "express";
import {
  listMyGifts,
  sendGift,
  redeemGiftCode,
} from "../controllers/giftController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", listMyGifts);
router.post("/", sendGift);
router.post("/redeem", redeemGiftCode);

export default router;
