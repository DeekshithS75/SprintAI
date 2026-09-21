import { validationResult } from "express-validator";

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return next();
  }

  const messages = errors.array().map((error) => error.msg);

  return res.status(400).json({
    success: false,
    message: messages.join(", "),
    errors: messages,
  });
};
