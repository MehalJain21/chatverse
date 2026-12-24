// src/features/rooms/room.socket.js
import { getMyRoomsQuery } from "./queries/getMyRooms.query.js";

export async function registerRoomSocket(socket) {
  const { id } = socket.data.user;
  socket.join(`user:${id}`);
  try {
    const rooms = await getMyRoomsQuery(id);
    socket.join(rooms.map((room) => room.id));
  } catch (error) {
    console.error("Join failed:", error.message);
  }
}