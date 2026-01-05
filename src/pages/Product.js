import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';

export default function Product(){
  const { id } = useParams();
  const { getProduct, addToCart, deleteProduct } = useProducts();
  const { user } = useAuth();
  const p = getProduct(id);
  if(!p) return <div className="alert alert-warning">Product not found</div>
  return (
    <div className="row">
      <div className="col-md-6">
        <img src={p.image} alt={p.name} className="img-fluid" />
      </div>
      <div className="col-md-6">
        <h3>{p.name}</h3>
        <p className="text-muted">{p.brand} ₦ {p.price}</p>
        <p>{p.description}</p>
        <button className="btn btn-success mr-2" onClick={()=>addToCart(p)}>Add to Cart</button>
        {user && <button className="btn btn-danger mr-2" onClick={()=>{
          if(window.confirm('Delete this product?')){
            deleteProduct(p.id);
          }
        }}>Delete Product</button>}
        {user && <Link to={`/products/${p.id}/edit`} className="btn btn-outline-secondary">Edit Product</Link>}
        
      </div>
      
    </div>
  )
}
