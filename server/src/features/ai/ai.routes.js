// features/ai/ai.routes.js
import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware.js";
import { askAboutChatQuery } from "./queries/askAboutChat.query.js";

const router = Router();

for (const task of ["summary", "reply"]) {
  router.post(`/:roomId/${task}`, requireAuth, async (req, res) => {
    const text = await askAboutChatQuery({ roomId: req.params.roomId, user: req.user, task });
    res.json({ text });
  });
}

export default router;