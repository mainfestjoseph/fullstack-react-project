const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  try {
    const userId = req.user;
    const { items, total } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'No items provided' });
    }
    const order = await Order.create({ user: userId, items, total });
    res.status(201).json(order);
  } catch (err) {
    console.error('createOrder error', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const userId = req.user;
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('getOrders error', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrder = async (req, res) => {
  try {
    const userId = req.user;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.user.toString() !== userId) return res.status(403).json({ message: 'Forbidden' });
    res.json(order);
  } catch (err) {
    console.error('getOrder error', err);
    res.status(500).json({ message: 'Server error' });
  }
};
