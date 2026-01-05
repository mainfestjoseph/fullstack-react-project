const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure we have a MongoDB URI. If not provided, fall back to a local MongoDB instance.
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shop-app';
if(!process.env.MONGO_URI){
  console.warn('Warning: process.env.MONGO_URI is not set. Falling back to local MongoDB at', MONGO_URI);
}

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err.message || err);
    process.exit(1);
  });

app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
