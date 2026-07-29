import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendOTPEmail = async (email, otp) => {
  await transporter.sendMail({
    from: `"SprintAI" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify Your Email",
    html: `
            <h2>Welcome to SprintAI</h2>

            <p>Your verification code is:</p>

            <h1>${otp}</h1>

            <p>This OTP expires in 5 minutes.</p>
        `,
  });
};
