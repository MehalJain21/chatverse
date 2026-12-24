// src/features/auth/auth.middleware.js
import { verifyToken } from "./auth.token.js";

export function requireAuth(req, res, next) {
  try {
    req.user = verifyToken(req.headers.authorization?.split(" ")[1]);
    next();
  } catch {
    res.status(401).json({ message: "Please login again" });
  }
}