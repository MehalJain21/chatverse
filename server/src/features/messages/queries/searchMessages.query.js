// features/messages/queries/searchMessages.query.js
import { messageRepository } from "../message.repository.js";
import { roomRepository } from "../../rooms/room.repository.js";
import { AppError } from "../../../shared/errors/AppError.js";

export async function searchMessagesQuery({ roomId, userId, term }) {
  if (!(await roomRepository.findMember(roomId, userId))) throw new AppError(403, "Not your chat");

  const cleanTerm = String(term ?? "").trim().slice(0, 50);
  if (cleanTerm.length < 2) throw new AppError(400, "Type at least 2 letters");

  return messageRepository.search(roomId, cleanTerm);
}