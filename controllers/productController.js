const Product = require('../models/Product');

const getProducts = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = {};

    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

const seedProducts = async (req, res, next) => {
  try {
    const sampleProducts = [
      {
        name: 'Paracetamol Tablets',
        description: 'Relief from fever and pain with trusted quality.',
        category: 'medicines',
        price: 45,
        imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80',
      },
      {
        name: 'Cold & Cough Syrup',
        description: 'Fast relief for cough, congestion, and sore throat.',
        category: 'medicines',
        price: 110,
        imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80',
      },
      {
        name: 'Digital Thermometer',
        description: 'Quick and accurate temperature readings.',
        category: 'healthcare',
        price: 280,
        imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80',
      },
      {
        name: 'Blood Pressure Monitor',
        description: 'Easy home monitoring for regular health checks.',
        category: 'healthcare',
        price: 1350,
        imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&q=80',
      },
      {
        name: 'Gentle Face Wash',
        description: 'Cleanse skin with a mild, soothing formula.',
        category: 'personal',
        price: 135,
        imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80',
      },
      {
        name: 'Baby Lotion',
        description: 'Gentle moisture for delicate baby skin.',
        category: 'baby',
        price: 135,
        imageUrl: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&q=80',
      },
    ];

    await Product.deleteMany({});
    const created = await Product.insertMany(sampleProducts);

    res.json({ message: 'Products seeded successfully', products: created });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  seedProducts,
};
