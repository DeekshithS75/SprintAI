import express from "express";

import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";

import { authenticateUser } from "../middleware/auth.middleware.js";

import {
  createTaskValidation,
  updateTaskValidation,
} from "../validations/task.validation.js";
import { handleValidationErrors } from "../middleware/validate.middleware.js";

const router = express.Router();

// CREATE TASK
router.post(
  "/projects/:projectId/tasks",
  authenticateUser,
  createTaskValidation,
  handleValidationErrors,
  createTask,
);

// GET ALL TASKS
router.get("/projects/:projectId/tasks", authenticateUser, getTasks);

// GET ONE TASK
router.get("/tasks/:id", authenticateUser, getTask);

// UPDATE TASK
router.patch(
  "/tasks/:id",
  authenticateUser,
  updateTaskValidation,
  handleValidationErrors,
  updateTask,
);

// DELETE TASK
router.delete("/tasks/:id", authenticateUser, deleteTask);

export default router;
