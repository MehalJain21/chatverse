// src/features/rooms/room.routes.js
import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware.js";
import { createPrivateChatCommand } from "./commands/createPrivateChat.command.js";
import { createGroupCommand } from "./commands/createGroup.command.js";
import { getMyRoomsQuery } from "./queries/getMyRooms.query.js";
import { getMessagesQuery } from "../messages/queries/getMessages.query.js";
import { searchMessagesQuery } from "../messages/queries/searchMessages.query.js";

const router = Router();
router.use(requireAuth);

function announce(req, room) {
  const io = req.app.get("io");
  const channels = room.members.map((member) => `user:${member.user.id}`);
  io.in(channels).socketsJoin(room.id);
  io.to(channels).emit("room:new", room);
}

router.get("/", async (req, res) => res.json(await getMyRoomsQuery(req.user.id)));

router.post("/private", async (req, res) => {
  const room = await createPrivateChatCommand({ userId: req.user.id, username: req.body?.username });
  announce(req, room);
  res.status(201).json(room);
});

router.post("/group", async (req, res) => {
  const { name, usernames } = req.body ?? {};
  const room = await createGroupCommand({ userId: req.user.id, name, usernames });
  announce(req, room);
  res.status(201).json(room);
});

router.get("/:roomId/messages", async (req, res) => {
  res.json(await getMessagesQuery({ roomId: req.params.roomId, userId: req.user.id }));
});



router.get("/:roomId/search", async (req, res) => {
  res.json(await searchMessagesQuery({ roomId: req.params.roomId, userId: req.user.id, term: req.query.q }));
});

export default router;