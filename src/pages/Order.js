import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function Order(){
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(()=>{
    const apiUrl = process.env.REACT_APP_API_URL;
    const token = localStorage.getItem('shop_token');
    if(!apiUrl || !token) return;
    fetch(`${apiUrl}/orders/${id}`, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(r=>r.json())
      .then(setOrder)
      .catch(err=>console.warn('Could not fetch order', err));
  }, [id]);

  if(!order) return <div className="alert alert-info">Loading...</div>

  return (
    <div>
      <h3>Order {order._id}</h3>
      <div className="text-muted">Placed: {new Date(order.createdAt).toLocaleString()}</div>
      <ul className="list-group mt-3">
        {order.items.map((it, i)=>(
          <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{it.name}</strong>
              <div className="text-muted">{it.price}</div>
            </div>
            <div>Qty: {it.qty}</div>
          </li>
        ))}
      </ul>
      <div className="mt-3"><strong>Total: </strong>{order.total}</div>
    </div>
  )
}
