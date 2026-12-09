import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../model/eventModel.js";
import { AppError } from "../utils/AppError.js";
import { validateEvent } from "../utils/validator.js";

export async function listEvents(req, res) {
  const { featured, search } = req.query;
  const events = await getEvents({ featured, search });
  res.json({ count: events.length, events });
}

export async function getEvent(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    throw new AppError("Invalid event id", 400);
  }
  const event = await getEventById(id);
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
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    throw new AppError("Invalid event id", 400);
  }
  const event = await updateEvent(id, req.body);
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  res.json({ message: "Event updated", event });
}

export async function removeEvent(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    throw new AppError("Invalid event id", 400);
  }
  const event = await deleteEvent(id);
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  res.json({ message: "Event deleted", event });
}
