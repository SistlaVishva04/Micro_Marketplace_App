const Product = require("../models/Product");
const User = require("../models/User");

exports.getProducts = async (req, res) => {
  const { page = 1, limit = 5, search = "" } = req.query;

  const query = {
    title: { $regex: search, $options: "i" }
  };

  const products = await Product.find(query)
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const total = await Product.countDocuments(query);

  res.json({
    products,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit)
  });
};

exports.getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product)
    return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(product);
};

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};

exports.toggleFavorite = async (req, res) => {
  const user = await User.findById(req.user._id);
  const productId = req.params.id;

  const index = user.favorites.indexOf(productId);

  if (index > -1) {
    user.favorites.splice(index, 1);
  } else {
    user.favorites.push(productId);
  }

  await user.save();
  res.json(user.favorites);
};