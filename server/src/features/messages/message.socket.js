// src/features/messages/message.socket.js
import { sendMessageCommand } from "./commands/sendMessage.command.js";

export function registerMessageSocket(io, socket) {
  socket.on("message:send", async (data) => {
    try {
      const message = await sendMessageCommand({
        senderId: socket.data.user.id,
        roomId: data?.roomId,
        text: data?.text,
                imageUrl: data?.imageUrl,
      });
      if (message) io.to(message.roomId).emit("message:new", message);
    } catch (error) {
      console.error("Send failed:", error.message);
    }
  });
}