const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Product = require("./models/Product");
const connectDB = require("./config/db");
dotenv.config();
connectDB();
const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_SEED_PASSWORD || "changeme123",
      salt,
    );
    const adminUser = await User.create({
      name: "Nikhil",
      email: "nikhil@cbnk.com",
      password: hashedPassword,
      role: "admin",
    });
    const products = [
      {
        name: "Wireless Noise-Cancelling Headphones",
        description:
          "Immersive sound experience with advanced active noise cancellation.",
        price: 299.99,
        category: "Electronics",
        stock: 15,
        imageUrl:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        ratings: 4.8,
        numReviews: 24,
      },
      {
        name: "Professional DSLR Camera",
        description:
          "Capture stunning moments with high-resolution clarity and speed.",
        price: 1199.99,
        category: "Electronics",
        stock: 8,
        imageUrl:
          "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        ratings: 4.9,
        numReviews: 50,
      },
      {
        name: "Classic White Sneakers",
        description:
          "Versatile and comfortable, a staple for any casual outfit.",
        price: 85.0,
        category: "Fashion",
        stock: 50,
        imageUrl:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        ratings: 4.5,
        numReviews: 89,
      },
      {
        name: "Slim Fit Denim Jacket",
        description:
          "A timeless denim jacket that pairs well with any casual outfit.",
        price: 65.0,
        category: "Fashion",
        stock: 40,
        imageUrl:
          "https://images.unsplash.com/photo-1551028719-00167b16eac5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        ratings: 4.3,
        numReviews: 31,
      },
      {
        name: "Minimalist Leather Wallet",
        description:
          "Compact and durable leather wallet with multiple card slots.",
        price: 45.0,
        category: "Accessories",
        stock: 60,
        imageUrl:
          "https://images.unsplash.com/photo-1627123424574-724758594e93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        ratings: 4.6,
        numReviews: 18,
      },
      {
        name: "Classic Aviator Sunglasses",
        description:
          "UV-protected aviator sunglasses with a timeless silhouette.",
        price: 55.0,
        category: "Accessories",
        stock: 35,
        imageUrl:
          "https://images.unsplash.com/photo-1572635196237-14b3f281503f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
        ratings: 4.4,
        numReviews: 22,
      },
    ];
    await Product.insertMany(products);
    console.log("✅ Data Imported Successfully!");
    process.exit();
  } catch (error) {
    console.error(`❌ Error with data import: ${error.message}`);
    process.exit(1);
  }
};
importData();
