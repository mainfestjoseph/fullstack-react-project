import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Product from './pages/Product';
import ImportProducts from './pages/ImportProducts';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Order from './pages/Order';
import OrderSuccess from './pages/OrderSuccess';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';

export default function App(){
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProductProvider>
          <Navbar />
          <div className="container mt-4">
            <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/products" element={<Products/>}/>
              <Route path="/products/import" element={<ImportProducts/>}/>
              <Route path="/products/new" element={<AddProduct/>}/>
              <Route path="/products/:id" element={<Product/>}/>
              <Route path="/products/:id/edit" element={<EditProduct/>}/>
              <Route path="/login" element={<Login/>}/>
              <Route path="/signup" element={<Signup/>}/>
              <Route path="/cart" element={<Cart/>}/>
              <Route path="/orders" element={<Orders/>}/>
              <Route path="/orders/:id" element={<Order/>}/>
              <Route path="/order-success" element={<OrderSuccess/>}/>
            </Routes>
          </div>
          <Footer />
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
