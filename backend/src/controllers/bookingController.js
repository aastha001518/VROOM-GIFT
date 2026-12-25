import {
  getBookingsByUser,
  getBookingById,
  createBooking,
  updateBooking,
  cancelBooking,
  deleteBooking,
} from "../model/bookingModel.js";
import { getEventById } from "../model/eventModel.js";
import { AppError } from "../utils/AppError.js";
import { validateBooking } from "../utils/validator.js";

const TIER_SURCHARGE = {
  "Grandstand Standard": 0,
  "Apex Lounge": 45,
  "Paddock VIP": 110,
};

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid booking id", 400);
  }
  return id;
}

export async function listMyBookings(req, res) {
  const bookings = await getBookingsByUser(req.userId);
  res.json({ count: bookings.length, bookings });
}

export async function getBooking(req, res) {
  const booking = await getBookingById(parseId(req.params.id), req.userId);
  if (!booking) {
    throw new AppError("Booking not found", 404);
  }
  res.json({ booking });
}

export async function addBooking(req, res) {
  const error = validateBooking(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const eventId = Number(req.body.event_id);
  const event = await getEventById(eventId);
  if (!event) {
    throw new AppError("Event not found", 404);
  }

  const quantity = Number(req.body.quantity || 1);
  const seatingTier = req.body.seating_tier || "Grandstand Standard";
  const foodAddons = Array.isArray(req.body.food_addons)
    ? req.body.food_addons
    : [];
  const merchAddons = Array.isArray(req.body.merch_addons)
    ? req.body.merch_addons
    : [];

  const surcharge = TIER_SURCHARGE[seatingTier] ?? 0;
  const computedTotal =
    req.body.total_price !== undefined
      ? Number(req.body.total_price)
      : (Number(event.starting_price) + surcharge) * quantity;

  const booking = await createBooking({
    user_id: req.userId,
    event_id: eventId,
    seating_tier: seatingTier,
    food_addons: foodAddons,
    merch_addons: merchAddons,
    quantity,
    total_price: computedTotal,
  });

  res.status(201).json({ message: "Booking confirmed", booking });
}

export async function editMyBooking(req, res) {
  const id = parseId(req.params.id);
  const existing = await getBookingById(id, req.userId);
  if (!existing) {
    throw new AppError("Booking not found", 404);
  }

  const quantity =
    req.body.quantity !== undefined ? Number(req.body.quantity) : existing.quantity;
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new AppError("quantity must be a whole number of at least 1", 400);
  }

  const seatingTier = req.body.seating_tier || existing.seating_tier;
  const foodAddons = Array.isArray(req.body.food_addons)
    ? req.body.food_addons
    : existing.food_addons;
  const merchAddons = Array.isArray(req.body.merch_addons)
    ? req.body.merch_addons
    : existing.merch_addons;

  const surcharge = TIER_SURCHARGE[seatingTier] ?? 0;
  const totalPrice = (Number(existing.starting_price) + surcharge) * quantity;

  const booking = await updateBooking(id, req.userId, {
    seating_tier: seatingTier,
    food_addons: foodAddons,
    merch_addons: merchAddons,
    quantity,
    total_price: totalPrice,
  });

  res.json({ message: "Booking updated", booking });
}

export async function cancelMyBooking(req, res) {
  const booking = await cancelBooking(parseId(req.params.id), req.userId);
  if (!booking) {
    throw new AppError("Booking not found", 404);
  }
  res.json({ message: "Booking cancelled", booking });
}

export async function removeMyBooking(req, res) {
  const booking = await deleteBooking(parseId(req.params.id), req.userId);
  if (!booking) {
    throw new AppError("Booking not found", 404);
  }
  res.json({ message: "Booking deleted", booking });
}
