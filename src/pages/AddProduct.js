import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export default function AddProduct() {
  const [form, setForm] = useState({
    name: '',
    brand: '',
    price: '',
    image: '',
    description: '',
    featured: false
  });
  const [file, setFile] = useState(null);
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();

    if (!form.name || !form.brand || !form.price || (!form.image && !file)) {
      alert('Please fill all required fields or upload an image');
      return;
    }

    const created = await addProduct(form, file);

    if (created) navigate('/products');
    else alert('Failed to add product');
  }

  return (
    <form onSubmit={submit}>
      <h3>Add Product</h3>
      <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
      <input className="form-control mb-2" placeholder="Brand" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} required />
      <input className="form-control mb-2" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
      <input className="form-control mb-2" placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} required={!file} />

      <div className="mb-2">
        <label className="form-label">Or upload image</label>
        <input className="form-control-file" type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
      </div>

      <textarea className="form-control mb-2" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

      <div className="form-check mb-2">
        <input className="form-check-input" type="checkbox" id="featured" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} />
        <label className="form-check-label" htmlFor="featured">Featured</label>
      </div>

      <button className="btn btn-primary">Add</button>
    </form>
  );
}
 

// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useProducts } from '../context/ProductContext';

// export default function ProductsList() {
//   const { products } = useProducts();
  
//   // IMPORTANT: Filter out duplicates by name AND id
//   const uniqueProducts = React.useMemo(() => {
//     if (!products || !Array.isArray(products)) return [];
    
//     const seenNames = new Set();
//     const seenIds = new Set();
    
//     return products.filter(product => {
//       if (!product || !product.id || !product.name) return false;
      
//       const nameKey = product.name.trim().toLowerCase();
//       const idKey = String(product.id).trim();
      
//       // Check if we've seen this product before
//       if (seenNames.has(nameKey) || seenIds.has(idKey)) {
//         console.warn('Removing duplicate:', product.name, product.id);
//         return false;
//       }
      
//       seenNames.add(nameKey);
//       seenIds.add(idKey);
//       return true;
//     });
//   }, [products]);
  
//   // Debug: Check what's happening
//   console.log('Original products:', products.length);
//   console.log('Unique products:', uniqueProducts.length);
//   console.log('Duplicates removed:', products.length - uniqueProducts.length);
  
//   return (
//     <>
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h2>All Products</h2>
//         <Link to="/products/add" className="btn btn-primary">
//           Add Product
//         </Link>
//       </div>
      
//       {uniqueProducts.length === 0 ? (
//         <div className="alert alert-info">
//           No products available. <Link to="/products/add">Add your first product</Link>
//         </div>
//       ) : (
//         <div className="row">
//           {uniqueProducts.map(product => (
//             <div className="col-md-4 mb-4" key={`${product.id}-${product.name}`}>
//               <div className="card h-100">
//                 <img 
//                   src={product.image} 
//                   className="card-img-top" 
//                   alt={product.name}
//                   style={{ height: '200px', objectFit: 'cover' }}
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
//                   }}
//                 />
//                 <div className="card-body">
//                   <h5 className="card-title">{product.name}</h5>
//                   <p className="card-text text-muted">{product.brand}</p>
//                   <p className="card-text font-weight-bold">{product.price}</p>
//                   <Link 
//                     to={`/products/${product.id}`} 
//                     className="btn btn-primary mr-2"
//                   >
//                     Details
//                   </Link>
//                   <button 
//                     className="btn btn-success"
//                     onClick={() => {/* add to cart logic */}}
//                   >
//                     Add to Cart
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </>
//   );
// }