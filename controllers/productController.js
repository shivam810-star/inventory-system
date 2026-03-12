const Product = require("../models/Product");

// Add product
exports.createProduct = async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
};

// Get all products
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// Get product by ID
exports.getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
};

// Update product
exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(product);
};

// Delete product
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};

// Search by name
exports.searchProduct = async (req, res) => {
  const products = await Product.find({
    productName: { $regex: req.query.name, $options: "i" }
  });
  res.json(products);
};

// Filter by category
exports.filterCategory = async (req, res) => {
  const products = await Product.find({
    category: req.query.cat
  });
  res.json(products);
};