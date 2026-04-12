const express = require('express');
const router = express.Router();
const {
  getCartItems,
  addToCart,
  removeCartItem,
} = require('../controllers/cartController');

router.get('/', getCartItems);
router.post('/', addToCart);
router.delete('/:id', removeCartItem);

module.exports = router;
