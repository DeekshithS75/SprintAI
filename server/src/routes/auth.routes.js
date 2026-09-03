import express from "express";

import {
  registerUser,
  verifyEmail,
  loginUser,
  verifyLoginOTP,
} from "../controllers/auth.controller.js";

import {
  registerValidation,
  verifyEmailValidation,
  loginValidation,
  verifyLoginOTPValidation,
} from "../validations/auth.validation.js";

const router = express.Router();

router.post("/register", registerValidation, registerUser);

router.post("/verify-email", verifyEmailValidation, verifyEmail);

router.post("/login", loginValidation, loginUser);

router.post("/verify-login-otp", verifyLoginOTPValidation, verifyLoginOTP);

export default router;
