import { Router } from "express";
import {
  listMyBookings,
  getBooking,
  addBooking,
  cancelMyBooking,
} from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", listMyBookings);
router.get("/:id", getBooking);
router.post("/", addBooking);
router.patch("/:id/cancel", cancelMyBooking);

export default router;
