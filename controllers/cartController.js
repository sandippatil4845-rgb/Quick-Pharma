const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

const getCartItems = async (req, res, next) => {
  try {
    const items = await CartItem.find().populate('product');
    res.json(items);
  } catch (error) {
    next(error);
  }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      res.status(400);
      throw new Error('productId and quantity are required');
    }

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    const existingItem = await CartItem.findOne({ product: productId });
    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();
      return res.json(existingItem);
    }

    const cartItem = new CartItem({ product: productId, quantity });
    await cartItem.save();

    res.status(201).json(cartItem);
  } catch (error) {
    next(error);
  }
};

const removeCartItem = async (req, res, next) => {
  try {
    const item = await CartItem.findById(req.params.id);
    if (!item) {
      res.status(404);
      throw new Error('Cart item not found');
    }

    await item.remove();
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCartItems,
  addToCart,
  removeCartItem,
};
