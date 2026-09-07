import express from "express";

import {
  createProject,
  getProjects,
  getProject,
} from "../controllers/project.controller.js";

import { authenticateUser } from "../middleware/auth.middleware.js";

import { createProjectValidation } from "../validations/project.validation.js";

const router = express.Router();

router.post("/", authenticateUser, createProjectValidation, createProject);
router.get("/", authenticateUser, getProjects);
router.get("/:id", authenticateUser, getProject);

export default router;
