import { Router } from "express";
import {
  listEvents,
  getEvent,
  addEvent,
  editEvent,
  removeEvent,
} from "../controllers/eventController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listEvents);
router.get("/:id", getEvent);
router.post("/", protect, authorize("admin"), addEvent);
router.put("/:id", protect, authorize("admin"), editEvent);
router.delete("/:id", protect, authorize("admin"), removeEvent);

export default router;
