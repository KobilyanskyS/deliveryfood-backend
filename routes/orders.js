import express from "express";
import db from "../models/index.js";

const { Orders, OrderItems, Users, Food } = db;
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const userId = req.user?.id ? Number(req.user.id) : null;
    const { order_items } = req.body;

    if (!userId) return res.status(401).json({ error: "Unauthorized request" });

    const user = await Users.findByPk(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const foods = await Food.findAll({
      where: { id: order_items.map((item) => item.food_id) },
    });

    const foodMap = {};
    foods.forEach((food) => {
      foodMap[food.id] = food;
    });

    const itemsByRestaurant = {};
    order_items.forEach((item) => {
      const food = foodMap[item.food_id];
      if (!food) return;
      const restId = food.restaurant_id;
      if (!itemsByRestaurant[restId]) itemsByRestaurant[restId] = [];
      itemsByRestaurant[restId].push(item);
    });

    for (const [restId, items] of Object.entries(itemsByRestaurant)) {
      const totalPrice = items.reduce(
        (sum, item) =>
          sum + (foodMap[item.food_id].price || 0) * (item.quantity || 1),
        0
      );

      const order = await Orders.create({
        user_id: userId,
        restaurant_id: Number(restId),
        total_price: totalPrice,
        status: "создан",
      });

      for (const item of items) {
        await OrderItems.create({
          order_id: order.id,
          food_id: item.food_id,
          quantity: item.quantity || 1,
        });
      }
    }

    res.status(201).json({ message: "Order created" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const paramId = Number(id);

    if (!req.user || req.user.id !== paramId)
      return res.status(403).json({ message: "Access denied" });

    const user = await Users.findByPk(paramId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const orders = await Orders.findAll({
      where: { user_id: paramId },
      order: [["createdAt", "DESC"]],
    });

    const allOrderIds = orders.map((order) => order.id);

    const orderItems = await OrderItems.findAll({
      where: { order_id: allOrderIds },
      attributes: [
        "id",
        "order_id",
        "food_id",
        "quantity",
        "createdAt",
        "updatedAt",
      ],
    });

    const foodIds = [...new Set(orderItems.map((item) => item.food_id))];
    const foods = await Food.findAll({ where: { id: foodIds } });
    const foodMap = {};
    foods.forEach((food) => {
      foodMap[food.id] = food;
    });

    const itemsByOrderId = {};
    orderItems.forEach((item) => {
      const enrichedItem = {
        ...item.toJSON(),
        food_name: foodMap[item.food_id]?.name || "Unknown",
        food_price: foodMap[item.food_id]?.price ?? 0,
      };

      if (!itemsByOrderId[item.order_id]) itemsByOrderId[item.order_id] = [];
      itemsByOrderId[item.order_id].push(enrichedItem);
    });

    const result = orders.map((order) => ({
      order: {
        ...order.toJSON(),
        items: itemsByOrderId[order.id] || [],
      },
    }));

    res.json({ orders: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
