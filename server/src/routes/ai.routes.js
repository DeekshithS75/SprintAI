import express from "express";
import { generateTasksController } from "../controllers/ai.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post(
  "/projects/:projectId/generate-tasks",
  authenticateUser,
  generateTasksController,
);

export default router;
