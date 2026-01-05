const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String },
  price: { type: String }, 
  description: { type: String },
  brand: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
