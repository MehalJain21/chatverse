// src/features/rooms/room.repository.js
import { prisma } from "../../shared/database/prisma.js";

const include = { members: { select: { user: { select: { id: true, username: true } } } } };

export const roomRepository = {
  findForUser: (userId) =>
    prisma.room.findMany({ where: { members: { some: { userId } } }, include, orderBy: { createdAt: "asc" } }),
  findByPrivateKey: (privateKey) => prisma.room.findUnique({ where: { privateKey }, include }),
  create: (data) => prisma.room.create({ data, include }),
  findMember: (roomId, userId) =>
    prisma.roomMember.findUnique({ where: { roomId_userId: { roomId, userId } } }),
};