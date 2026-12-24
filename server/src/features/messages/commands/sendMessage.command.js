// src/features/messages/commands/sendMessage.command.js
import { messageRepository } from "../message.repository.js";
import { roomRepository } from "../../rooms/room.repository.js";
import { CLOUDINARY_CLOUD_NAME } from "../../../config/env.js";

export async function sendMessageCommand({ senderId, roomId, text, imageUrl }) {
  const cleanText = typeof text === "string" ? text.trim().slice(0, 500) : "";
  const prefix = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/`;
  const image = typeof imageUrl === "string" && imageUrl.startsWith(prefix) ? imageUrl : null;

  if (typeof roomId !== "string" || (!cleanText && !image)) return null;
  if (!(await roomRepository.findMember(roomId, senderId))) return null;

  return messageRepository.add({ senderId, roomId, text: cleanText, imageUrl: image });
}