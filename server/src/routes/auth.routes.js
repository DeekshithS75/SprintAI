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

const router = express.Router();

router.post("/register", registerValidation, registerUser);

router.post("/verify-email", verifyEmailValidation, verifyEmail);

router.post("/login", loginValidation, loginUser);

router.post("/verify-login-otp", verifyLoginOTPValidation, verifyLoginOTP);

router.post("/forgot-password", forgotPasswordValidation, forgotPassword);

router.post("/reset-password", resetPasswordValidation, resetPassword);

export default router;
