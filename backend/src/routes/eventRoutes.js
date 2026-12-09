import { Router } from "express";
import {
  listEvents,
  getEvent,
  addEvent,
  editEvent,
  removeEvent,
} from "../controllers/eventController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listEvents);
router.get("/:id", getEvent);
router.post("/", protect, addEvent);
router.put("/:id", protect, editEvent);
router.delete("/:id", protect, removeEvent);

export default router;
