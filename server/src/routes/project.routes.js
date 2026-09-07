import express from "express";

import { createProject } from "../controllers/project.controller.js";

import { authenticateUser } from "../middleware/auth.middleware.js";

import { createProjectValidation } from "../validations/project.validation.js";

const router = express.Router();

router.post("/", authenticateUser, createProjectValidation, createProject);

export default router;
