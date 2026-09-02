import {
  registerUser,
  verifyEmail,
  loginUser,
} from "../controllers/auth.controller.js";

import {
  registerValidation,
  verifyEmailValidation,
  loginValidation,
} from "../validations/auth.validation.js";

const router = express.Router();

router.post("/register", registerValidation, registerUser);

router.post("/verify-email", verifyEmailValidation, verifyEmail);

router.post("/login", loginValidation, loginUser);

export default router;
