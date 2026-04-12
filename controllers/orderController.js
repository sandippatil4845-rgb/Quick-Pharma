const Order = require('../models/Order');
const Product = require('../models/Product');

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const placeOrder = async (req, res, next) => {
  try {
    const { customerName, phone, address, items } = req.body;

    if (!customerName || !phone || !address || !Array.isArray(items) || items.length === 0) {
      res.status(400);
      throw new Error('customerName, phone, address, and items are required');
    }

    const orderItems = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findById(item.productId);
        if (!product) {
          throw new Error(`Product not found: ${item.productId}`);
        }

        return {
          product: product._id,
          name: product.name,
          price: product.price,
          quantity: item.quantity || 1,
        };
      })
    );

    const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = new Order({
      customerName,
      phone,
      address,
      items: orderItems,
      totalAmount,
    });

    await order.save();
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOrders,
  placeOrder,
};
