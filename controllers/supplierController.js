const Supplier = require('../models/Supplier');

// List all suppliers
exports.index = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('suppliers/index', { suppliers });
};

// Form new supplier
exports.newForm = (req, res) => {
  res.render('suppliers/new');
};

// Create supplier
exports.create = async (req, res) => {
  await Supplier.create(req.body);
  res.redirect('/suppliers');
};

// Form edit supplier
exports.editForm = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  res.render('suppliers/edit', { supplier });
};

// Update supplier
exports.update = async (req, res) => {
  await Supplier.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/suppliers');
};

// Delete supplier
exports.delete = async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};
