// server/src/features/auth/auth.routes.js
import { Router } from "express";
import { registerUserCommand } from "./commands/registerUser.command.js";
import { loginUserQuery } from "./queries/loginUser.query.js";
import { createToken } from "./auth.token.js";

const router = Router();

const toSession = (user) => ({
  token: createToken(user),
  user: { id: user.id, username: user.username },
});

router.post("/register", async (req, res) => {
  const user = await registerUserCommand(req.body ?? {});
  res.status(201).json(toSession(user));
});

router.post("/login", async (req, res) => {
  const user = await loginUserQuery(req.body ?? {});
  res.json(toSession(user));
});

export default router;