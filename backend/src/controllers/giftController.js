import {
  getGiftsForUser,
  getGiftByIdForSender,
  createGift,
  updateGift,
  deleteGift,
  redeemGift,
} from "../model/giftModel.js";
import { AppError } from "../utils/AppError.js";
import { validateGift } from "../utils/validator.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid gift id", 400);
  }
  return id;
}

export async function listMyGifts(req, res) {
  const gifts = await getGiftsForUser(req.userId, req.user.email);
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

export async function editMyGift(req, res) {
  const id = parseId(req.params.id);
  const existing = await getGiftByIdForSender(id, req.userId);
  if (!existing) {
    throw new AppError("Gift not found", 404);
  }
  if (existing.status !== "sent") {
    throw new AppError("Redeemed gifts cannot be edited", 400);
  }

  const recipientName = req.body.recipient_name ?? existing.recipient_name;
  const message = req.body.message ?? existing.message;
  const amount =
    req.body.amount !== undefined ? Number(req.body.amount) : Number(existing.amount);

  if (!String(recipientName).trim()) {
    throw new AppError("recipient_name is required", 400);
  }
  if (Number.isNaN(amount) || amount <= 0) {
    throw new AppError("Valid positive amount is required", 400);
  }

  const gift = await updateGift(id, req.userId, {
    recipient_name: recipientName,
    message,
    amount,
  });

  res.json({ message: "Digital gift updated", gift });
}

export async function removeMyGift(req, res) {
  const id = parseId(req.params.id);
  const existing = await getGiftByIdForSender(id, req.userId);
  if (!existing) {
    throw new AppError("Gift not found", 404);
  }
  if (existing.status !== "sent") {
    throw new AppError("Redeemed gifts cannot be deleted", 400);
  }

  const gift = await deleteGift(id, req.userId);
  res.json({ message: "Digital gift deleted", gift });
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
