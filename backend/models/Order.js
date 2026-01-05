const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  productId: { type: String },
  name: { type: String },
  price: { type: String },
  image: { type: String },
  qty: { type: Number, default: 1 }
});

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [OrderItemSchema],
  total: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
