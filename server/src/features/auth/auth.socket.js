// server/src/features/auth/auth.socket.js
import { verifyToken } from "./auth.token.js";

export function socketAuth(socket, next) {
  try {
    socket.data.user = verifyToken(socket.handshake.auth.token);
    next();
  } catch {
    next(new Error("Unauthorized"));
  }
}