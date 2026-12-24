// src/features/rooms/commands/createPrivateChat.command.js
import { roomRepository } from "../room.repository.js";
import { userRepository } from "../../auth/user.repository.js";
import { AppError } from "../../../shared/errors/AppError.js";

export async function createPrivateChatCommand({ userId, username }) {
  const friend = await userRepository.findByUsername(String(username ?? "").trim().toLowerCase());
  if (!friend) throw new AppError(404, "User not found");
  if (friend.id === userId) throw new AppError(400, "Choose a friend, not yourself");

  const privateKey = [userId, friend.id].sort().join(":");
  const existing = await roomRepository.findByPrivateKey(privateKey);

  return existing ?? roomRepository.create({
    privateKey,
    members: { create: [{ userId }, { userId: friend.id }] },
  });
}