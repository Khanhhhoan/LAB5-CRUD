const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

// List all products
exports.index = async (req, res) => {
  const products = await Product.find().populate('supplierId');
  res.render('products/index', { products });
};

// Form new product
exports.newForm = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('products/new', { suppliers });
};

// Create product
exports.create = async (req, res) => {
  await Product.create(req.body);
  res.redirect('/products');
};

// Form edit product
exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  res.render('products/edit', { product, suppliers });
};

// Update product
exports.update = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/products');
};

// Delete product
exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};
