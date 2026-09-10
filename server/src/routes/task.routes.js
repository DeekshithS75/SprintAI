import express from "express";

import { createTask, getTasks } from "../controllers/task.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";

import { createTaskValidation } from "../validations/task.validation.js";

const router = express.Router();

router.post(
  "/projects/:projectId/tasks",
  authenticateUser,
  createTaskValidation,
  createTask,
);

router.get("/projects/:projectId/tasks", authenticateUser, getTasks);

export default router;
