import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../model/eventModel.js";
import { AppError } from "../utils/AppError.js";
import { validateEvent } from "../utils/validator.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid event id", 400);
  }
  return id;
}

export async function listEvents(req, res) {
  const { featured, search } = req.query;
  const events = await getEvents({ featured, search });
  res.json({ count: events.length, events });
}

export async function getEvent(req, res) {
  const event = await getEventById(parseId(req.params.id));
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  res.json({ event });
}

export async function addEvent(req, res) {
  const error = validateEvent(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const event = await createEvent(req.body);
  res.status(201).json({ message: "Event created", event });
}

export async function editEvent(req, res) {
  const id = parseId(req.params.id);
  const existing = await getEventById(id);
  if (!existing) {
    throw new AppError("Event not found", 404);
  }

  const merged = { ...existing, ...req.body };
  const error = validateEvent(merged);
  if (error) {
    throw new AppError(error, 400);
  }

  const event = await updateEvent(id, merged);
  res.json({ message: "Event updated", event });
}

export async function removeEvent(req, res) {
  const event = await deleteEvent(parseId(req.params.id));
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  res.json({ message: "Event deleted", event });
}
