// server/src/features/auth/queries/loginUser.query.js
import bcrypt from "bcryptjs";
import { userRepository } from "../user.repository.js";
import { AppError } from "../../../shared/errors/AppError.js";

export async function loginUserQuery({ username, password }) {
  const name = String(username ?? "").trim().toLowerCase();
  const user = await userRepository.findByUsername(name);
  const valid = user && (await bcrypt.compare(String(password ?? ""), user.passwordHash));

  if (!valid) throw new AppError(401, "Wrong username or password");
  return user;
}