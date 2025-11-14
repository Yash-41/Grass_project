require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product'); // Make sure path is correct

const connStr = process.env.MONGO_URI;

const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Toys'];
const sampleImg = 'https://picsum.photos/seed/';

async function seedProducts() {
  try {
    await mongoose.connect(connStr, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB Atlas');

    // Delete existing products
    await Product.deleteMany({});

    const products = [];
    for (let i = 1; i <= 50; i++) {
      products.push({
        name: `Product ${i}`,
        price: Math.floor(Math.random() * 5000) + 100, // random price between 100-5100
        image: `${sampleImg}${i}/300/200`,
        category: categories[i % categories.length],
        description: `This is the description for Product ${i}`
      });
    }

    await Product.insertMany(products);
    console.log('Inserted 50 products into MongoDB Atlas');

    mongoose.disconnect();
  } catch (err) {
    console.error(err);
  }
}

seedProducts();
