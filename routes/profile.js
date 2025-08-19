import express from 'express';
import db from '../models/index.js';
 
const { Users } = db;
const router = express.Router();
 
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const paramId = Number(id);
 
    if (!req.user || req.user.id !== paramId) {
      return res.status(403).json({ message: 'Access denied' });
    }
 
    const user = await Users.findByPk(paramId);
 
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
 
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});
 
router.put('/', async (req, res) => {
  try {
    const userId = req.user && req.user.id ? Number(req.user.id) : null;
    const { address } = req.body;
 
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized reques' });
    }
 
    const user = await Users.findByPk(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
 
    await user.update({ address });
    res.json({ message: 'Адрес обновлён', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});
 
export default router;
