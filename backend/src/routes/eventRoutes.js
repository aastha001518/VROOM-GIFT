import { Router } from "express";
import {
  listEvents,
  getEvent,
  addEvent,
  editEvent,
  removeEvent,
  uploadEventGuide,
  deleteEventGuide,
  downloadEventGuide,
} from "../controllers/eventController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { uploadPdf } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.get("/", listEvents);
router.get("/:id", getEvent);
router.post("/", protect, authorize("admin"), addEvent);
router.put("/:id", protect, authorize("admin"), editEvent);
router.delete("/:id", protect, authorize("admin"), removeEvent);

router.put(
  "/:id/guide",
  protect,
  authorize("admin"),
  uploadPdf,
  checkFileSignature,
  uploadEventGuide
);
router.delete("/:id/guide", protect, authorize("admin"), deleteEventGuide);
router.get("/:id/guide", protect, downloadEventGuide);

export default router;
