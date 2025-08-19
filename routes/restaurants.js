import express from 'express';
import db from '../models/index.js';

const { Restaurants, Food } = db;
const router = express.Router();

router.get('/', async (req, res) => {
  const restaurants = await Restaurants.findAll();
  res.json(restaurants);
});

router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurants.findByPk(req.params.id, { include: [{ model: Food }] });
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    const foods = restaurant.Foods || restaurant.Food || [];
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;