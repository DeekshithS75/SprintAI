import express from "express";

import {
  registerUser,
  verifyEmail,
  loginUser,
  verifyLoginOTP,
  forgotPassword,
  resetPassword,
} from "../controllers/auth.controller.js";

import {
  registerValidation,
  verifyEmailValidation,
  loginValidation,
  verifyLoginOTPValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
} from "../validations/auth.validation.js";
import { handleValidationErrors } from "../middleware/validate.middleware.js";

const router = express.Router();

router.post("/register", registerValidation, handleValidationErrors, registerUser);

router.post(
  "/verify-email",
  verifyEmailValidation,
  handleValidationErrors,
  verifyEmail,
);

router.post("/login", loginValidation, handleValidationErrors, loginUser);

router.post(
  "/verify-login-otp",
  verifyLoginOTPValidation,
  handleValidationErrors,
  verifyLoginOTP,
);

router.post(
  "/forgot-password",
  forgotPasswordValidation,
  handleValidationErrors,
  forgotPassword,
);

router.post(
  "/reset-password",
  resetPasswordValidation,
  handleValidationErrors,
  resetPassword,
);

export default router;
