import { Router } from "express";
import {
  listMemberships,
  subscribeMembership,
} from "../controllers/membershipController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", listMemberships);
router.post("/subscribe", protect, subscribeMembership);

export default router;
