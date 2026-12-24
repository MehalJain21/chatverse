// server/src/features/presence/presence.socket.js
const onlineUsers = new Map();

export function registerPresenceSocket(io, socket) {
  const { id, username } = socket.data.user;
  onlineUsers.set(id, (onlineUsers.get(id) ?? 0) + 1);
  io.emit("presence:update", [...onlineUsers.keys()]);

  socket.on("typing", (data) => {
    const roomId = data?.roomId;
    if (socket.rooms.has(roomId)) socket.to(roomId).emit("typing", { roomId, username });
  });

  socket.on("disconnect", () => {
    const count = onlineUsers.get(id) - 1;
    if (count > 0) onlineUsers.set(id, count);
    else onlineUsers.delete(id);
    io.emit("presence:update", [...onlineUsers.keys()]);
  });
}