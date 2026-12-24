// src/features/messages/message.repository.js
import { prisma } from "../../shared/database/prisma.js";

const include = { sender: { select: { username: true } } };

export const messageRepository = {
  add: (data) => prisma.message.create({ data, include }),

  async findRecent(roomId, limit) {
    const messages = await prisma.message.findMany({
      where: { roomId },
      orderBy: { createdAt: "desc" },
      take: limit,
      include,
    });
    return messages.reverse();
  },

  search: (roomId, term) =>
    prisma.message.findMany({
      where: { roomId, text: { contains: term, mode: "insensitive" } },
      orderBy: { createdAt: "desc" },
      take: 20,
      include,
    }),
};