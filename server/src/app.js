// server/src/app.js
import express from "express";
import cors from "cors";
import { CLIENT_URL } from "./config/env.js";
import authRoutes from "./features/auth/auth.routes.js";
import roomRoutes from "./features/rooms/room.routes.js";
import mediaRoutes from "./features/media/media.routes.js";
import aiRoutes from "./features/ai/ai.routes.js";

const app = express();
app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/auth", authRoutes);
app.use("/rooms", roomRoutes);
app.use("/media", mediaRoutes);
app.use("/ai", aiRoutes);

app.use((error, req, res, next) => {
  const status = error.status || 500;
  if (status === 500) console.error(req.method, req.originalUrl, error);
  res.status(status).json({ message: status === 500 ? "Something went wrong" : error.message });
});

export default app;