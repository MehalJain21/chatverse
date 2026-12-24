// src/features/rooms/commands/createGroup.command.js
import { roomRepository } from "../room.repository.js";
import { userRepository } from "../../auth/user.repository.js";
import { AppError } from "../../../shared/errors/AppError.js";

export async function createGroupCommand({ userId, name, usernames }) {
  const groupName = String(name ?? "").trim();
  if (!groupName || groupName.length > 30) throw new AppError(400, "Group name: 1-30 characters");
  if (!Array.isArray(usernames) || usernames.length > 20) throw new AppError(400, "Add up to 20 members");

  const ids = new Set([userId]);
  for (const username of usernames) {
    const user = await userRepository.findByUsername(String(username).trim().toLowerCase());
    if (!user) throw new AppError(404, `User not found: ${username}`);
    ids.add(user.id);
  }
  if (ids.size < 2) throw new AppError(400, "Add at least one friend");

  return roomRepository.create({
    name: groupName,
    isGroup: true,
    members: { create: [...ids].map((id) => ({ userId: id })) },
  });
}