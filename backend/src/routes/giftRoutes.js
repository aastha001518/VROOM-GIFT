import { Router } from "express";
import {
  listMyGifts,
  sendGift,
  editMyGift,
  removeMyGift,
  redeemGiftCode,
} from "../controllers/giftController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", listMyGifts);
router.post("/", sendGift);
router.put("/:id", editMyGift);
router.delete("/:id", removeMyGift);
router.post("/redeem", redeemGiftCode);

export default router;
