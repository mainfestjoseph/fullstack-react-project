const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

exports.getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
};

exports.createProduct = async (req, res) => {
  const data = { ...req.body };
  if(req.file){
    data.image = `/uploads/${req.file.filename}`;
  }
  const product = await Product.create(data);
  res.status(201).json(product);
};

exports.updateProduct = async (req, res) => {
  const data = { ...req.body };
  if(req.file){
    data.image = `/uploads/${req.file.filename}`;
  }
  const product = await Product.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
};


exports.deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};
