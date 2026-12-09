import {
  getGiftsForUser,
  createGift,
  redeemGift,
} from "../model/giftModel.js";
import { findById } from "../model/userModel.js";
import { AppError } from "../utils/AppError.js";
import { validateGift } from "../utils/validator.js";

export async function listMyGifts(req, res) {
  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }
  const gifts = await getGiftsForUser(req.userId, user.email);
  res.json({ count: gifts.length, gifts });
}

export async function sendGift(req, res) {
  const error = validateGift(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const gift = await createGift({
    sender_id: req.userId,
    recipient_name: req.body.recipient_name,
    recipient_email: req.body.recipient_email,
    gift_type: req.body.gift_type || "event_pass",
    event_id: req.body.event_id || null,
    amount: req.body.amount,
    message: req.body.message || "",
    delivery_date: req.body.delivery_date || null,
  });

  res.status(201).json({ message: "Digital gift created", gift });
}

export async function redeemGiftCode(req, res) {
  const { gift_code } = req.body ?? {};
  if (!gift_code || typeof gift_code !== "string" || !gift_code.trim()) {
    throw new AppError("gift_code is required", 400);
  }

  const gift = await redeemGift(gift_code, req.userId);
  if (!gift) {
    throw new AppError("Gift code is invalid or already redeemed", 404);
  }

  res.json({ message: "Gift redeemed successfully", gift });
}
