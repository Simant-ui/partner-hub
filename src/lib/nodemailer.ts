import nodemailer from "nodemailer";

const emailServerHost = process.env.EMAIL_SERVER_HOST;
const emailServerPort = parseInt(process.env.EMAIL_SERVER_PORT || "587");
const emailServerUser = process.env.EMAIL_SERVER_USER;
const emailServerPassword = process.env.EMAIL_SERVER_PASSWORD;
const emailFrom = process.env.EMAIL_FROM;

export const transporter = nodemailer.createTransport({
  host: emailServerHost,
  port: emailServerPort,
  secure: emailServerPort === 465, // true for 465, false for other ports
  auth: {
    user: emailServerUser,
    pass: emailServerPassword,
  },
});

export const sendVerificationEmail = async (to: string, code: string) => {
  const mailOptions = {
    from: `"Partner Hub" <${emailFrom}>`,
    to,
    subject: "Verify your email - Partner Hub",
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #1a202c; text-align: center;">Welcome to Partner Hub!</h2>
        <p style="color: #4a5568; font-size: 16px;">Thank you for registering. Please use the following verification code to complete your registration:</p>
        <div style="background-color: #edf2f7; padding: 15px; text-align: center; border-radius: 4px; margin: 20px 0;">
          <span style="font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #2d3748;">${code}</span>
        </div>
        <p style="color: #718096; font-size: 14px;">If you didn't request this, you can safely ignore this email.</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
        <p style="color: #a0aec0; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} Partner Hub. All rights reserved.</p>
      </div>
    `,
  };

  return await transporter.sendMail(mailOptions);
};
