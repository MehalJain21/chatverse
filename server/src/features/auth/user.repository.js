// server/src/features/auth/user.repository.js
import { prisma } from "../../shared/database/prisma.js";

export const userRepository = {
  findByUsername: (username) => prisma.user.findUnique({ where: { username } }),
  create: (data) => prisma.user.create({ data }),
};