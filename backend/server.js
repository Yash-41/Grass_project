// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const MONGO_URL = "mongodb://127.0.0.1:27017/products";  // <-- UPDATE THIS IF USING ATLAS

const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`📌 ${req.method} ${req.url}`, "Body:", req.body);
  next();
});

mongoose.connect(MONGO_URL)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// API routes
app.use("/api", productRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("🔥 Server is running (direct MongoDB URL connected!)");
});

// Start server
app.listen(PORT,'0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
