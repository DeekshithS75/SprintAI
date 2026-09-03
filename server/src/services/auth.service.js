import User from "../models/user.model.js";
import OTP from "../models/otp.model.js";

import bcrypt from "bcrypt";

import generateOTP from "../utils/generateOTP.js";
import { hashValue } from "../utils/hash.js";
import { sendOTPEmail } from "./email.service.js";
import { compareValue } from "../utils/hash.js";

import { generateToken } from "../utils/jwt.js";

export const registerService = async (userData) => {
  const { name, email, password } = userData;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const otp = generateOTP();
  const hashedOTP = await hashValue(otp);

  await OTP.deleteMany({
    email,
    purpose: "REGISTER",
  });

  await OTP.create({
    email,

    otp: hashedOTP,

    purpose: "REGISTER",

    data: {
      name,

      password: hashedPassword,
    },

    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
  });

  await sendOTPEmail(email, otp);
  return {
    success: true,
    statusCode: 200,
    message: "OTP sent successfully",
  };
};

export const verifyEmailService = async (userData) => {
  const { email, otp } = userData;

  const otpDoc = await OTP.findOne({
    email,
    purpose: "REGISTER",
  });

  if (!otpDoc) {
    throw new Error("OTP expired or not found");
  }

  const isValidOTP = await compareValue(otp, otpDoc.otp);

  if (!isValidOTP) {
    throw new Error("Invalid OTP");
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const user = await User.create({
    name: otpDoc.data.name,
    email: otpDoc.email,
    password: otpDoc.data.password,
    isEmailVerified: true,
  });

  await OTP.deleteOne({
    _id: otpDoc._id,
  });

  const token = generateToken(user._id);

  return {
    success: true,
    statusCode: 201,
    message: "Email verified successfully",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};

export const loginService = async (userData) => {
  const { email, password } = userData;

  // Find user
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Check email verification
  if (!user.isEmailVerified) {
    throw new Error("Please verify your email first");
  }

  // Compare password
  const isPasswordValid = await compareValue(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  // Generate login OTP
  const otp = generateOTP();

  // Hash OTP before storing
  const hashedOTP = await hashValue(otp);

  // Remove previous login OTPs
  await OTP.deleteMany({
    email,
    purpose: "LOGIN",
  });

  // Save new OTP
  await OTP.create({
    email,
    otp: hashedOTP,
    purpose: "LOGIN",
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
  });

  // Send OTP
  await sendOTPEmail(email, otp);

  return {
    success: true,
    statusCode: 200,
    message: "Login OTP sent successfully",
  };
};

export const verifyLoginOTPService = async (userData) => {
  const { email, otp } = userData;

  // Find LOGIN OTP
  const otpDoc = await OTP.findOne({
    email,
    purpose: "LOGIN",
  });

  if (!otpDoc) {
    throw new Error("OTP expired or not found");
  }

  // Compare entered OTP with hashed OTP
  const isValidOTP = await compareValue(otp, otpDoc.otp);

  if (!isValidOTP) {
    throw new Error("Invalid OTP");
  }

  // Find user
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  // Delete OTP so it cannot be reused
  await OTP.deleteOne({
    _id: otpDoc._id,
  });

  // Generate JWT
  const token = generateToken(user._id);

  return {
    success: true,
    statusCode: 200,
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};
