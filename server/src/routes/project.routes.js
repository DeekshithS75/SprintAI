import express from "express";

import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.js";

import { authenticateUser } from "../middleware/auth.middleware.js";

import {
  createProjectValidation,
  updateProjectValidation,
} from "../validations/project.validation.js";
import { handleValidationErrors } from "../middleware/validate.middleware.js";

const router = express.Router();

router.post(
  "/",
  authenticateUser,
  createProjectValidation,
  handleValidationErrors,
  createProject,
);
router.get("/", authenticateUser, getProjects);
router.get("/:id", authenticateUser, getProject);
router.patch(
  "/:id",
  authenticateUser,
  updateProjectValidation,
  handleValidationErrors,
  updateProject,
);
router.delete("/:id", authenticateUser, deleteProject);
export default router;
