import express from "express";
import { registerUser, verifyEmail } from "../controllers/auth.controller.js";

import {
  registerValidation,
  verifyEmailValidation,
} from "../validations/auth.validation.js";

const router = express.Router();

router.post("/register", registerValidation, registerUser);

router.post("/verify-email", verifyEmailValidation, verifyEmail);

export default router;
