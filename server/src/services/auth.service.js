import User from "../models/user.model.js";
import OTP from "../models/otp.model.js";

import bcrypt from "bcrypt";

import generateOTP from "../utils/generateOTP.js";
import { hashValue } from "../utils/hash.js";
import { sendOTPEmail } from "./email.service.js";
import { compareValue } from "../utils/hash.js";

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

  // Find OTP document
  const otpDoc = await OTP.findOne({
    email,
    purpose: "REGISTER",
  });

  if (!otpDoc) {
    throw new Error("OTP expired or not found");
  }

  // Compare entered OTP with hashed OTP
  const isValidOTP = await compareValue(otp, otpDoc.otp);

  if (!isValidOTP) {
    throw new Error("Invalid OTP");
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("User already exists");
  }

  // Create verified user
  const user = await User.create({
    name: otpDoc.data.name,
    email: otpDoc.email,
    password: otpDoc.data.password,
    isEmailVerified: true,
  });

  // Delete OTP after successful verification
  await OTP.deleteOne({
    _id: otpDoc._id,
  });

  return {
    success: true,
    statusCode: 201,
    message: "Email verified successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};
