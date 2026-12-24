// src/features/messages/queries/getMessages.query.js
import { messageRepository } from "../message.repository.js";
import { roomRepository } from "../../rooms/room.repository.js";
import { AppError } from "../../../shared/errors/AppError.js";

export async function getMessagesQuery({ roomId, userId }) {
  if (!(await roomRepository.findMember(roomId, userId))) throw new AppError(403, "Not your chat");
  return messageRepository.findRecent(roomId, 50);
}