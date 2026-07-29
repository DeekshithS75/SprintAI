import { registerService } from "../services/auth.service.js";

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
