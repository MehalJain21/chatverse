// src/features/rooms/queries/getMyRooms.query.js
import { roomRepository } from "../room.repository.js";

export const getMyRoomsQuery = (userId) => roomRepository.findForUser(userId);