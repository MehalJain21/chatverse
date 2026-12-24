// server/src/features/auth/auth.token.js
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../config/env.js";

export const createToken = ({ id, username }) =>
  jwt.sign({ id, username }, JWT_SECRET, { expiresIn: "7d" });

export const verifyToken = (token) => jwt.verify(token, JWT_SECRET);