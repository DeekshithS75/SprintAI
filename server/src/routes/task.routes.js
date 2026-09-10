import express from "express";

import { createTask } from "../controllers/task.controller.js";

import { authenticateUser } from "../middleware/auth.middleware.js";

import { createTaskValidation } from "../validations/task.validation.js";

const router = express.Router();

router.post(
  "/projects/:projectId/tasks",
  authenticateUser,
  createTaskValidation,
  createTask,
);

export default router;
