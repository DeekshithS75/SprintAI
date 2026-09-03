import {
  registerService,
  verifyEmailService,
  loginService,
  verifyLoginOTPService,
} from "../services/auth.service.js";
import { generateToken } from "../utils/jwt.js";

export const registerUser = async (req, res) => {
  try {
    const result = await registerService(req.body);

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const result = await verifyEmailService(req.body);

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const result = await loginService(req.body);

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyLoginOTP = async (req, res) => {
  try {
    const result = await verifyLoginOTPService(req.body);

    res.status(result.statusCode).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
