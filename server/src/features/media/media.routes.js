// src/features/media/media.routes.js
import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware.js";
import { getUploadSignatureQuery } from "./queries/getUploadSignature.query.js";

const router = Router();

router.get("/signature", requireAuth, (req, res) => res.json(getUploadSignatureQuery()));

export default router;