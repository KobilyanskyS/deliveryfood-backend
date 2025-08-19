import express from 'express';
import db from '../models/index.js';
import { generateOTP, sendOtpToEmail } from '../services/otp.js';
import { generateTokens } from '../services/jwt.js';

const { Users } = db;
const router = express.Router();

router.post('/', async (req, res) => {
  const { name, password, otp_code } = req.body;

  let user;

  if (otp_code) {
    user = await Users.findOne({ where: { name, otp_code } });
    if (!user) return res.status(401).json({ error: 'Неверный OTP или email' });
  }

  else if (password) {
    user = await Users.findOne({ where: { name, password } });
    if (!user) return res.status(401).json({ error: 'Неверный логин или пароль' });
  }

  else if (name) {
    user = await Users.findOne({ where: { name } });
    if (!user) user = await Users.create({ name });

    const otp = generateOTP();
    await user.update({ otp_code: otp });
    await sendOtpToEmail(name, otp);

    return res.json({ message: 'OTP отправлен' });
  }

  const tokens = generateTokens(user);
  await user.update({ refresh_token: tokens.refreshToken });
  return res.json({ message: 'Authorization successful', tokens });
});

export default router;