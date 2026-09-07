import { body } from "express-validator";

export const createProjectValidation = [
  body("name").trim().notEmpty().withMessage("Project name is required"),

  body("description").optional().trim(),

  body("status")
    .optional()
    .isIn(["PLANNING", "ACTIVE", "COMPLETED"])
    .withMessage("Invalid project status"),
];

export const updateProjectValidation = [
  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Project name cannot be empty"),

  body("description").optional().trim(),

  body("status")
    .optional()
    .isIn(["PLANNING", "ACTIVE", "COMPLETED"])
    .withMessage("Invalid project status"),
];
