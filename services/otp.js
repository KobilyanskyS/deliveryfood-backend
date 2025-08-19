import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000);
}

export async function sendOtpToEmail(email, otp) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"DeliveryFood" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `${otp} - Код подтверждения DeliveryFood`,
      text: `Ваш код подтверждения для входа в DeliveryFood: ${otp}`,
      html: `<p>Ваш код подтверждения для входа в DeliveryFood: <strong>${otp}</strong></p>`,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`OTP sent to ${email}: ${info.messageId}`);
  } catch (error) {
    console.error('Error sending OTP email:', error);
    throw new Error('Не удалось отправить OTP на email');
  }
}