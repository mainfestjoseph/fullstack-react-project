import React from 'react';
import { Link } from 'react-router-dom';

export default function OrderSuccess(){
  return (
    <div className="text-center">
      <h3>Order Successful</h3>
      <p className="text-muted">Thank you! Your order has been placed successfully.</p>
      <Link to="/orders" className="btn btn-primary">View Orders</Link>
    </div>
  )
}
