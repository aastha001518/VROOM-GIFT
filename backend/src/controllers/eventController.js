import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  setGuide,
} from "../model/eventModel.js";
import { AppError } from "../utils/AppError.js";
import { validateEvent } from "../utils/validator.js";
import { removeUpload, uploadPath } from "../utils/files.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid event id", 400);
  }
  return id;
}

function publicEvent(event) {
  const { guide_path: guidePath, ...rest } = event;
  return { ...rest, has_guide: Boolean(guidePath) };
}

export async function listEvents(req, res) {
  const { featured, search } = req.query;
  const events = await getEvents({ featured, search });
  res.json({
    count: events.length,
    events: events.map(publicEvent),
  });
}

export async function getEvent(req, res) {
  const event = await getEventById(parseId(req.params.id));
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  res.json({ event: publicEvent(event) });
}

export async function addEvent(req, res) {
  const error = validateEvent(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const event = await createEvent(req.body);
  res.status(201).json({ message: "Event created", event: publicEvent(event) });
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
  res.json({ message: "Event updated", event: publicEvent(event) });
}

export async function removeEvent(req, res) {
  const event = await deleteEvent(parseId(req.params.id));
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  await removeUpload(event.guide_path);
  res.json({ message: "Event deleted", event: publicEvent(event) });
}

export async function uploadEventGuide(req, res) {
  if (!req.file) {
    throw new AppError("Choose a PDF to upload", 400);
  }
  const newPath = `documents/${req.file.filename}`;

  try {
    const id = parseId(req.params.id);
    const event = await getEventById(id);
    if (!event) {
      throw new AppError("Event not found", 404);
    }

    const updated = await setGuide(event.id, newPath);
    await removeUpload(event.guide_path);
    res.json({
      message: "Race guide uploaded",
      event: publicEvent(updated),
    });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteEventGuide(req, res) {
  const id = parseId(req.params.id);
  const event = await getEventById(id);
  if (!event) {
    throw new AppError("Event not found", 404);
  }

  const updated = await setGuide(event.id, null);
  await removeUpload(event.guide_path);
  res.json({
    message: "Race guide removed",
    event: publicEvent(updated),
  });
}

export async function downloadEventGuide(req, res, next) {
  const id = parseId(req.params.id);
  const event = await getEventById(id);
  if (!event) {
    throw new AppError("Event not found", 404);
  }
  if (!event.guide_path) {
    throw new AppError("This event has no race guide yet", 404);
  }

  res.sendFile(
    uploadPath(event.guide_path),
    {
      headers: {
        "Content-Disposition": `inline; filename="event-${event.id}-guide.pdf"`,
      },
    },
    (err) => {
      if (err && !res.headersSent) {
        next(new AppError("File not found", 404));
      }
    }
  );
}
