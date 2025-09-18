const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());

// Session config
app.use(session({
  secret: 'mySecretKey', // 👉 nên để process.env.SESSION_SECRET trong .env
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // để false khi test HTTP (Postman)
}));

// -------------------- MongoDB Connect --------------------
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// -------------------- Schema & Models --------------------
const supplierSchema = new mongoose.Schema({
  name: String,
  address: String,
  phone: String
});

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier' }
});

const Supplier = mongoose.model('Supplier', supplierSchema);
const Product = mongoose.model('Product', productSchema);

// -------------------- CRUD Supplier --------------------
// Create supplier
app.post('/suppliers', async (req, res) => {
  try {
    const supplier = new Supplier(req.body);
    await supplier.save();
    res.json(supplier);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all suppliers
app.get('/suppliers', async (req, res) => {
  const suppliers = await Supplier.find();
  res.json(suppliers);
});

// Update supplier
app.put('/suppliers/:id', async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(supplier);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete supplier
app.delete('/suppliers/:id', async (req, res) => {
  try {
    await Supplier.findByIdAndDelete(req.params.id);
    res.json({ message: 'Supplier deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// -------------------- CRUD Product --------------------
// Create product
app.post('/products', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all products (populate supplier)
app.get('/products', async (req, res) => {
  const products = await Product.find().populate('supplier');
  res.json(products);
});

// Update product
app.put('/products/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete product
app.delete('/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// -------------------- Session & Cookie Test --------------------
// Login -> tạo session
app.post('/login', (req, res) => {
  const { username } = req.body;
  req.session.user = username;
  res.send(`User ${username} logged in, session created!`);
});

// Profile -> check session
app.get('/profile', (req, res) => {
  if (req.session.user) {
    res.send(`Welcome back ${req.session.user}, your session is active!`);
  } else {
    res.status(401).send('Not logged in');
  }
});

// Logout -> hủy session
app.post('/logout', (req, res) => {
  req.session.destroy();
  res.send('Logged out, session destroyed');
});

// -------------------- Start Server --------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});