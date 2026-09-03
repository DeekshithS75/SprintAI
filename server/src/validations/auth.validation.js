import { body } from "express-validator";

export const registerValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),

  body("email").trim().isEmail().withMessage("Invalid email"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

export const verifyEmailValidation = [
  body("email").trim().isEmail().withMessage("Invalid email"),

  body("otp")
    .trim()
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be 6 digits"),
];

export const loginValidation = [
  body("email").trim().isEmail().withMessage("Invalid email"),

  body("password").notEmpty().withMessage("Password is required"),
];

export const verifyLoginOTPValidation = [
  body("email").trim().isEmail().withMessage("Invalid email"),

  body("otp")
    .trim()
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be 6 digits"),
];

export const forgotPasswordValidation = [
  body("email").trim().isEmail().withMessage("Invalid email"),
];

export const resetPasswordValidation = [
  body("email").trim().isEmail().withMessage("Invalid email"),

  body("otp")
    .trim()
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be 6 digits"),

  body("newPassword")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];
