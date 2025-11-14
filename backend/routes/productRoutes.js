// routes/productRoutes.js
const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

// GET products with pagination & optional search
router.get('/products', async (req, res) => {
  console.log("Query params:", req.query);
  const { page = 1, limit = 10, search = '' } = req.query;

  try {
    const query = search ? { name: { $regex: search, $options: 'i' } } : {};
    const total = await Product.countDocuments(query);

    const products = await Product.find(query)
      .skip((page - 1) * Number(limit))
      .limit(Number(limit));

    res.json({
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      data: products,
    });
  } catch (err) {
    console.error("❌ GET /products error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST add a new product
router.post('/products', async (req, res) => {
  console.log("POST body:", req.body);
  try {
    const newProduct = new Product(req.body);
    const saved = await newProduct.save();
    res.json(saved);
  } catch (err) {
    console.error("❌ POST /products error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
