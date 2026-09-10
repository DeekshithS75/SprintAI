import { body } from "express-validator";

export const createTaskValidation = [
  body("title").trim().notEmpty().withMessage("Task title is required"),

  body("description").optional().trim(),

  body("status")
    .optional()
    .isIn(["TODO", "IN_PROGRESS", "DONE"])
    .withMessage("Invalid task status"),

  body("priority")
    .optional()
    .isIn(["LOW", "MEDIUM", "HIGH"])
    .withMessage("Invalid task priority"),
];

export const updateTaskValidation = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Task title cannot be empty"),

  body("description").optional().trim(),

  body("status")
    .optional()
    .isIn(["TODO", "IN_PROGRESS", "DONE"])
    .withMessage("Invalid task status"),

  body("priority")
    .optional()
    .isIn(["LOW", "MEDIUM", "HIGH"])
    .withMessage("Invalid task priority"),
];
