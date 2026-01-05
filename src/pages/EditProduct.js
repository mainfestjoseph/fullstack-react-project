import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export default function EditProduct(){
  const { id } = useParams();
  const { getProduct, updateProduct } = useProducts();
  const p = getProduct(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(p ? {...p} : { name: '', brand: '', price: '', image: '', description: '', featured: false });
  const [file, setFile] = useState(null);

  if(!p) return <div className="alert alert-warning">Product not found</div>

  async function submit(e){
    e.preventDefault();
    const apiUrl = process.env.REACT_APP_API_URL;
    if(apiUrl && file){
      const fd = new FormData();
      fd.append('image', file);
      fd.append('name', form.name);
      fd.append('brand', form.brand);
      fd.append('price', form.price);
      fd.append('description', form.description);
      fd.append('featured', form.featured);
      await fetch(`${apiUrl}/products/${id}`, { method: 'PUT', body: fd, headers: { 'Authorization': localStorage.getItem('shop_token') ? `Bearer ${localStorage.getItem('shop_token')}` : '' } });
      navigate(`/products/${id}`);
      return;
    }
    await updateProduct(id, form);
    navigate(`/products/${id}`);
  }

  return (
    <form onSubmit={submit}>
      <h3>Edit Product</h3>
      <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} required />
      <input className="form-control mb-2" placeholder="Brand" value={form.brand} onChange={e=>setForm({...form, brand: e.target.value})} required />
      <input className="form-control mb-2" placeholder="Price" value={form.price} onChange={e=>setForm({...form, price: e.target.value})} required />
      <input className="form-control mb-2" placeholder="Image URL" value={form.image} onChange={e=>setForm({...form, image: e.target.value})} required={!file} />
      <div className="mb-2">
        <label className="form-label">Or upload image</label>
        <input className="form-control-file" type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
      </div>
      <textarea className="form-control mb-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description: e.target.value})} />
      <div className="form-check mb-2">
        <input className="form-check-input" type="checkbox" id="featured" checked={form.featured} onChange={e=>setForm({...form, featured: e.target.checked})} />
        <label className="form-check-label" htmlFor="featured">Featured</label>
      </div>
      <button className="btn btn-primary">Save</button>
    </form>
  )
}
