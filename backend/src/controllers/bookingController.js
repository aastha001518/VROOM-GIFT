import {
  getBookingsByUser,
  getBookingById,
  createBooking,
  cancelBooking,
} from "../model/bookingModel.js";
import { getEventById } from "../model/eventModel.js";
import { AppError } from "../utils/AppError.js";
import { validateBooking } from "../utils/validator.js";

const TIER_SURCHARGE = {
  "Grandstand Standard": 0,
  "Apex Lounge": 45,
  "Paddock VIP": 110,
};

export async function listMyBookings(req, res) {
  const bookings = await getBookingsByUser(req.userId);
  res.json({ count: bookings.length, bookings });
}

export async function getBooking(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    throw new AppError("Invalid booking id", 400);
  }
  const booking = await getBookingById(id, req.userId);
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

export async function cancelMyBooking(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    throw new AppError("Invalid booking id", 400);
  }
  const booking = await cancelBooking(id, req.userId);
  if (!booking) {
    throw new AppError("Booking not found", 404);
  }
  res.json({ message: "Booking cancelled", booking });
}
