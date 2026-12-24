// server/src/features/auth/commands/registerUser.command.js
import bcrypt from "bcryptjs";
import { userRepository } from "../user.repository.js";
import { AppError } from "../../../shared/errors/AppError.js";

export async function registerUserCommand({ username, password }) {
  const name = String(username ?? "").trim().toLowerCase();
  const pass = String(password ?? "");

  if (!/^[a-z0-9_]{3,20}$/.test(name)) throw new AppError(400, "Username: 3-20 letters, numbers or _");
  if (pass.length < 6 || pass.length > 72) throw new AppError(400, "Password: 6-72 characters");
  if (await userRepository.findByUsername(name)) throw new AppError(409, "Username already taken");

  const passwordHash = await bcrypt.hash(pass, 10);
  return userRepository.create({ username: name, passwordHash });
}