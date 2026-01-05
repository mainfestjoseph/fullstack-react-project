import React, { useEffect, useState } from 'react';

export default function Orders(){
  const [orders, setOrders] = useState([]);

  useEffect(()=>{
    const apiUrl = process.env.REACT_APP_API_URL;
    const token = localStorage.getItem('shop_token');
    if(!apiUrl || !token) return;
    fetch(`${apiUrl}/orders`, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(r=>r.json())
      .then(setOrders)
      .catch(err=>console.warn('Could not fetch orders', err));
  }, []);

  return (
    <div>
      <h3>Your Orders</h3>
      {orders.length===0 && <p className="text-muted">No orders yet.</p>}
      <div className="list-group">
        {orders.map(o=> (
          <div key={o._id} className="list-group-item">
            <div className="d-flex justify-content-between">
              <div>
                <strong>Order {o._id}</strong>
                <div className="text-muted">{new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <div>
                <span className="badge badge-primary">{o.items.length} items</span>
                <span className="ml-2">{o.total}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
