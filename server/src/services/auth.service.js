import User from "../models/user.model.js";
import OTP from "../models/otp.model.js";

import bcrypt from "bcrypt";

import generateOTP from "../utils/generateOTP.js";
import { hashValue } from "../utils/hash.js";
import { sendOTPEmail } from "./email.service.js";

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
