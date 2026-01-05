// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useProducts } from '../context/ProductContext';

// export default function ImportProducts(){
//   const [text, setText] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState(null);
//   const { addProduct } = useProducts();
//   const navigate = useNavigate();

//   // Expected input: CSV per line: name,brand,price,image,description,featured
//   async function submit(e){
//     e.preventDefault();
//     const lines = text.split('\n').map(l=>l.trim()).filter(Boolean);
//     if(lines.length===0) return setMessage({ type: 'warning', text: 'No lines to import' });
//     setLoading(true);
//     const results = [];
//     for(const line of lines){
//       const parts = line.split(',').map(p=>p.trim());
//       const [name, brand, price, image, description, featured] = parts;
//       const prod = { name: name||'Unnamed', brand: brand||'', price: price||'₦0.00', image: image||'', description: description||'', featured: (''+featured).toLowerCase()==='true' };
//       try{
//         const created = await addProduct(prod);
//         results.push({ ok: true, product: created });
//       }catch(err){
//         results.push({ ok: false, error: err.message || String(err) });
//       }
//     }
//     setLoading(false);
//     setMessage({ type: 'success', text: `Imported ${results.filter(r=>r.ok).length} of ${results.length} lines` });
//     // navigate back to products after brief delay
//     setTimeout(()=>navigate('/products'), 900);
//   }

//   return (
//     <div>
//       <h3>Bulk Import Products</h3>
//       <p className="text-muted">Paste CSV lines (one product per line): <br/>name, brand, price, imageUrl, description, featured(true/false)</p>
//       {message && <div className={`alert alert-${message.type==='success'? 'success' : 'warning'}`}>{message.text}</div>}
//       <form onSubmit={submit}>
//         <div className="form-group">
//           <textarea className="form-control" rows={8} value={text} onChange={e=>setText(e.target.value)} placeholder={"Samsung S10+,Samsung,₦1000.00,https://i.imgur.com/abc.jpg,Great phone,true"} />
//         </div>
//         <button className="btn btn-primary" disabled={loading}>{loading? 'Importing...' : 'Import'}</button>
//       </form>
//     </div>
//   )
// }
