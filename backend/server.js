import "dotenv/config";
import path from "node:path";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { initDb } from "./src/config/initDb.js";
import { UPLOAD_ROOT } from "./src/config/paths.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { protect } from "./src/middleware/authMiddleware.js";
import authRoutes from "./src/routes/authRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import eventRoutes from "./src/routes/eventRoutes.js";
import merchandiseRoutes from "./src/routes/merchandiseRoutes.js";
import bookingRoutes from "./src/routes/bookingRoutes.js";
import giftRoutes from "./src/routes/giftRoutes.js";
import membershipRoutes from "./src/routes/membershipRoutes.js";

const app = express();
const PORT = Number(process.env.PORT) || 8000;

const allowedOrigins = [
  process.env.CLIENT_URL || "http://localhost:5173",
  "http://127.0.0.1:5173",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.use(
  "/uploads/avatars",
  express.static(path.join(UPLOAD_ROOT, "avatars"), { maxAge: "7d" })
);
app.use(
  "/uploads/merch",
  express.static(path.join(UPLOAD_ROOT, "merch"), { maxAge: "7d" })
);

app.get("/", (req, res) => {
  res.send("Vroom & Gift backend is running");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Vroom & Gift API is healthy",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", protect, profileRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/merchandise", merchandiseRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/gifts", giftRoutes);
app.use("/api/memberships", membershipRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server:", error);
    process.exit(1);
  }
}

start();
