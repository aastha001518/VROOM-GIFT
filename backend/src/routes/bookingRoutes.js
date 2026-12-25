import { Router } from "express";
import {
  listMyBookings,
  getBooking,
  addBooking,
  editMyBooking,
  cancelMyBooking,
  removeMyBooking,
} from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", listMyBookings);
router.get("/:id", getBooking);
router.post("/", addBooking);
router.put("/:id", editMyBooking);
router.patch("/:id/cancel", cancelMyBooking);
router.delete("/:id", removeMyBooking);

export default router;
