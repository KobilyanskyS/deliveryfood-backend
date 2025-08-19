import express from 'express';
import { verifyRefresh, generateTokens } from '../services/jwt.js';
import db from '../models/index.js';

const { Users } = db;
const router = express.Router();

router.post('/', async (req, res) => {
  const { refresh_token } = req.body;
  if (!refresh_token) return res.status(400).json({ error: 'Нет refresh_token' });

  try {
    const payload = verifyRefresh(refresh_token);
    const user = await Users.findByPk(payload.id);

    if (!user || user.refresh_token !== refresh_token) {
      return res.status(403).json({ error: 'Недействительный refresh токен' });
    }

    const newTokens = generateTokens(user);
    await user.update({ refresh_token: newTokens.refreshToken });

    res.json({ message: 'Токены обновлены', tokens: newTokens });
  } catch (err) {
    res.status(403).json({ error: 'Ошибка верификации токена' });
  }
});

export default router;