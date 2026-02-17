require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");

connectDB();

const seed = async () => {
  await User.deleteMany();
  await Product.deleteMany();

  await User.insertMany([
    {
      name: "Test User 1",
      email: "test1@example.com",
      password: await bcrypt.hash("123456", 10)
    },
    {
      name: "Test User 2",
      email: "test2@example.com",
      password: await bcrypt.hash("123456", 10)
    }
  ]);


  const products = [];

  for (let i = 1; i <= 10; i++) {
    products.push({
      title: `Product ${i}`,
      price: i * 100,
      description: `High quality product number ${i}`,
     image: `https://picsum.photos/seed/product${i}/400/400`
    });
  }

  await Product.insertMany(products);

  console.log("Data Seeded Successfully");
  process.exit();
};

seed();