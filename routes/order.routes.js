const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const auth = require("../middleware/auth");

// Create Order
router.post("/", auth, async (req, res) => {
  const { items, address, phone } = req.body;

  const total = items.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  const order = new Order({
    user: req.user.id,
    items,
    total,
    address,
    phone
  });

  await order.save();
  res.json({ message: "Order placed successfully", order });
});

// User Orders
router.get("/my", auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id });
  res.json(orders);
});

module.exports = router;
