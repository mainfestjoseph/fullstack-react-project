
// import React, { createContext, useState, useContext, useEffect } from 'react';
// import api from '../api';

// const ProductContext = createContext();

// const sample = [
//   { id: '1', name: 'Galaxy S10+', brand: 'Samsung', price: '₦1,000.00', image: 'https://images.unsplash.com/photo-1560849735-f0a88439a4a3', description: 'Samsung Galaxy S10+ is a badass phone', featured: true },
//   { id: '2', name: 'iPhone X', brand: 'Apple', price: '₦2,000.00', image: 'https://images.unsplash.com/photo-1516245556508-7d60d4ff0f39', description: 'iPhone X', featured: false },
//   { id: '3', name: 'Pixel 5', brand: 'Google', price: '₦1,500.00', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab', description: 'Pixel phone', featured: true },
//   { id: '4', name: 'Nokia 3310', brand: 'Nokia', price: '₦500.00', image: 'https://images.unsplash.com/photo-1689620817504-2f77cbddf142', description: 'Classic phone', featured: false },

// ];

// export function ProductProvider({ children }) {
//   const [products, setProducts] = useState(() => {
//     try {
//       const raw = localStorage.getItem('shop_products');
//       return raw ? JSON.parse(raw) : sample;
//     } catch {
//       return sample;
//     }
//   });

//   const [cart, setCart] = useState(() => {
//     try {
//       const raw = localStorage.getItem('shop_cart');
//       return raw ? JSON.parse(raw) : [];
//     } catch {
//       return [];
//     }
//   });

//   // Sync localStorage
//   useEffect(() => localStorage.setItem('shop_products', JSON.stringify(products)), [products]);
//   useEffect(() => localStorage.setItem('shop_cart', JSON.stringify(cart)), [cart]);

//   // Fetch backend products and merge without duplicates
//   useEffect(() => {
//     const apiUrl = process.env.REACT_APP_API_URL;
//     if (!apiUrl) return;

//     let mounted = true;
//     api.get('/products')
//       .then(data => {
//         if (!mounted || !Array.isArray(data)) return;
//         const normalized = data.map(p => ({ ...p, id: String(p._id || p.id) }));
//         setProducts(prev => {
//           const existingIds = new Set(prev.map(p => p.id));
//           const newProducts = normalized.filter(p => !existingIds.has(p.id));
//           return [...prev, ...newProducts];
//         });
//       })
//       .catch(err => console.warn('API fetch failed:', err.message));

//     return () => { mounted = false; };
//   }, []);

//   // Add product
//   async function addProduct(productData, file = null) {
//     const apiUrl = process.env.REACT_APP_API_URL;

//     // Prevent duplicates by name
//     if (products.some(p => p.name === productData.name)) {
//       alert('Product with this name already exists');
//       return null;
//     }

//     let created = null;

//     if (apiUrl) {
//       try {
//         if (file) {
//           const fd = new FormData();
//           fd.append('image', file);
//           Object.keys(productData).forEach(key => fd.append(key, productData[key]));
//           const token = localStorage.getItem('shop_token') || '';
//           const res = await fetch(`${apiUrl}/products`, {
//             method: 'POST',
//             body: fd,
//             headers: token ? { Authorization: `Bearer ${token}` } : {}
//           });
//           created = await res.json();
//         } else {
//           created = await api.post('/products', productData);
//         }
//       } catch (err) {
//         console.warn('API add failed, adding locally:', err.message);
//       }
//     }

//     if (!created) {
//       created = { ...productData, id: Date.now().toString() };
//     } else {
//       created.id = String(created._id || created.id);
//     }

//     setProducts(prev => [created, ...prev]);
//     return created;
//   }

//   // Update product
//   function updateProduct(id, data) {
//     const normalizedId = String(id);
//     setProducts(prev => prev.map(p => p.id === normalizedId ? { ...p, ...data } : p));
//   }

//   // Delete product
//   async function deleteProduct(id) {
//     const normalizedId = String(id);
//     const apiUrl = process.env.REACT_APP_API_URL;

//     if (apiUrl) {
//       try {
//         const token = localStorage.getItem('shop_token') || '';
//         const res = await fetch(`${apiUrl}/products/${normalizedId}`, {
//           method: 'DELETE',
//           headers: token ? { Authorization: `Bearer ${token}` } : {}
//         });
//         if (!res.ok) {
//           const errorData = await res.json();
//           throw new Error(errorData.message || 'Failed to delete product');
//         }
//       } catch (err) {
//         console.error('Delete failed:', err.message);
//         alert('Failed to delete product: ' + err.message);
//         return; // stop deletion if backend fails
//       }
//     }

//     // Remove from frontend state
//     setProducts(prev => prev.filter(p => p.id !== normalizedId));
//   }

//   function getProduct(id) {
//     return products.find(p => p.id === String(id));
//   }

//   function addToCart(product) {
//     setCart(prev => [...prev, product]);
//   }

//   function clearCart() {
//     setCart([]);
//   }

//   return (
//     <ProductContext.Provider value={{
//       products,
//       addProduct,
//       updateProduct,
//       deleteProduct,
//       getProduct,
//       cart,
//       addToCart,
//       clearCart
//     }}>
//       {children}
//     </ProductContext.Provider>
//   );
// }

// export function useProducts() {
//   const context = useContext(ProductContext);
//   if (!context) throw new Error('useProducts must be used within ProductProvider');
//   return context;
// }

// export default ProductContext;


import React, {
  createContext,
  useState,
  useContext,
  useEffect
} from 'react';
import api from '../api';

const ProductContext = createContext();

const sample = [
  {
    id: '1',
    name: 'Galaxy S10+',
    brand: 'Samsung',
    price: '₦1,000.00',
    image: 'https://images.unsplash.com/photo-1560849735-f0a88439a4a3',
    description: 'Samsung Galaxy S10+ is a badass phone',
    featured: true
  },
  {
    id: '2',
    name: 'iPhone X',
    brand: 'Apple',
    price: '₦2,000.00',
    image: 'https://images.unsplash.com/photo-1516245556508-7d60d4ff0f39',
    description: 'iPhone X',
    featured: false
  },
  {
    id: '3',
    name: 'Pixel 5',
    brand: 'Google',
    price: '₦1,500.00',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab',
    description: 'Pixel phone',
    featured: true
  },
  {
    id: '4',
    name: 'Nokia 3310',
    brand: 'Nokia',
    price: '₦500.00',
    image: 'https://images.unsplash.com/photo-1689620817504-2f77cbddf142',
    description: 'Classic phone',
    featured: false
  }
];

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem('shop_products');
      return raw ? JSON.parse(raw) : sample;
    } catch {
      return sample;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem('shop_cart');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  /* ------------------ Local Storage Sync ------------------ */
  useEffect(() => {
    localStorage.setItem('shop_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('shop_cart', JSON.stringify(cart));
  }, [cart]);

  /* ------------------ Fetch Products ------------------ */
  useEffect(() => {
    const apiUrl = process.env.REACT_APP_API_URL;
    if (!apiUrl) return;

    api.get('/products')
      .then(data => {
        if (!Array.isArray(data)) return;

        const normalized = data.map(p => ({
          ...p,
          id: String(p._id || p.id)
        }));

        setProducts(prev => {
          const ids = new Set(prev.map(p => p.id));
          return [...prev, ...normalized.filter(p => !ids.has(p.id))];
        });
      })
      .catch(err => console.warn(err.message));
  }, []);

  /* ------------------ CART LOGIC ------------------ */

  function addToCart(product) {
  setCart(prev => {
    const existingProduct = prev.find(p => p.id === product.id);

    // If product already exists → increment quantity
    if (existingProduct) {
      alert(`${product.name} added to cart`);

      return prev.map(p =>
        p.id === product.id
          ? { ...p, quantity: p.quantity + 1 }
          : p
      );
    }

    // If product does not exist → add once
    alert(`${product.name} added to cart`);

    return [...prev, { ...product, quantity: 1 }];
  });

}

  function increaseQty(id) {
    setCart(prev =>
      prev.map(p =>
        p.id === id ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  }

  function decreaseQty(id) {
    setCart(prev =>
      prev
        .map(p =>
          p.id === id
            ? { ...p, quantity: p.quantity - 1 }
            : p
        )
        .filter(p => p.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  /* ------------------ PRODUCT CRUD ------------------ */

  async function addProduct(productData, file = null) {
    const apiUrl = process.env.REACT_APP_API_URL;
    let created = null;

    if (apiUrl) {
      try {
        if (file) {
          const fd = new FormData();
          fd.append('image', file);
          Object.keys(productData).forEach(k =>
            fd.append(k, productData[k])
          );

          const token = localStorage.getItem('shop_token') || '';
          const res = await fetch(`${apiUrl}/products`, {
            method: 'POST',
            body: fd,
            headers: token
              ? { Authorization: `Bearer ${token}` }
              : {}
          });
          created = await res.json();
        } else {
          created = await api.post('/products', productData);
        }
      } catch {}
    }

    if (!created) {
      created = { ...productData, id: Date.now().toString() };
    }

    created.id = String(created._id || created.id);
    setProducts(prev => [created, ...prev]);
    return created;
  }

  async function deleteProduct(id) {
    const apiUrl = process.env.REACT_APP_API_URL;
    if (apiUrl) {
      try {
        const token = localStorage.getItem('shop_token') || '';
        await fetch(`${apiUrl}/products/${id}`, {
          method: 'DELETE',
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : {}
        });
      } catch {
        return;
      }
    }
    setProducts(prev => prev.filter(p => p.id !== id));
  }

  function updateProduct(id, data) {
    setProducts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, ...data } : p
      )
    );
  }

  function getProduct(id) {
    return products.find(p => p.id === String(id));
  }

  return (
    <ProductContext.Provider
      value={{
        products,
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        addProduct,
        updateProduct,
        deleteProduct,
        getProduct
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error(
      'useProducts must be used within ProductProvider'
    );
  }
  return context;
}

export default ProductContext;

