// import React from 'react';
// import { useProducts } from '../context/ProductContext';
// import { useNavigate } from 'react-router-dom';

// export default function Cart(){
// 	const { cart, clearCart } = useProducts();
// 	const navigate = useNavigate();

// 	async function checkout(){
// 		const apiUrl = process.env.REACT_APP_API_URL;
// 		const token = localStorage.getItem('shop_token');
// 		if(apiUrl && token){
// 			try{
// 				const total = cart.map(c=>parseFloat((c.price||'').replace(/[^0-9.-]+/g,'')||0)).reduce((a,b)=>a+b,0).toFixed(2);
// 				const res = await fetch(`${apiUrl}/orders`, {
// 					method: 'POST',
// 					headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
// 					body: JSON.stringify({ items: cart.map(p=>({ productId: p.id, name: p.name, price: p.price, image: p.image, qty: 1 })), total: `$${total}` })
// 				});
// 				if(!res.ok) throw new Error('Order failed');
// 				clearCart();
// 				navigate('/order-success');
// 				return;
// 			}catch(err){
// 				console.error('Order API failed', err);
// 				alert('Could not place order via API. Falling back to local.');
// 			}
// 		}

// 		// fallback
// 		clearCart();
// 		navigate('/order-success');
// 	}

// 	if(cart.length===0) return <div className="alert alert-info">Your cart is empty</div>

// 	return (
// 		<div>
// 			<h3>Your Cart</h3>
// 			<ul className="list-group mb-3">
// 				{cart.map((c, i)=>(
// 					<li className="list-group-item" key={i}>
// 						<div className="d-flex justify-content-between align-items-center">
// 							<div>
// 								<strong>{c.name}</strong>
// 								<div className="text-muted">{c.brand} • {c.price}</div>
// 							</div>
// 							<img src={c.image} alt={c.name} style={{height: '50px', objectFit: 'cover'}} />
// 						</div>
// 					</li>
// 				))}
// 			</ul>
// 			<button className="btn btn-success" onClick={checkout}>Place Order</button>
// 		</div>
// 	)
// }
import React from 'react';
import { useProducts } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart
  } = useProducts();

  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => {
    const price = parseFloat((item.price || '').replace(/[^0-9.-]+/g, '')) || 0;
    return sum + price * item.quantity;
  }, 0);

  async function checkout() {
    const apiUrl = process.env.REACT_APP_API_URL;
    const token = localStorage.getItem('shop_token');

    if (apiUrl && token) {
      try {
        const res = await fetch(`${apiUrl}/orders`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            items: cart.map(p => ({
              productId: p.id,
              name: p.name,
              price: p.price,
              image: p.image,
              qty: p.quantity
            })),
            total: `₦${total.toFixed(2)}`
          })
        });

        if (!res.ok) throw new Error('Order failed');

        clearCart();
        navigate('/order-success');
        return;
      } catch (err) {
        console.error(err);
        alert('Order API failed, using local checkout.');
      }
    }

    clearCart();
    navigate('/order-success');
  }

  if (cart.length === 0) {
    return <div className="alert alert-info">Your cart is empty</div>;
  }

  return (
    <div>
      <h3>Your Cart</h3>

      <ul className="list-group mb-3">
        {cart.map(item => (
          <li key={item.id} className="list-group-item">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <strong>{item.name}</strong>
                <div className="text-muted">{item.brand}</div>
                <div>₦ {item.price}</div>

                <div className="mt-2">
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => decreaseQty(item.id)}
                  >−</button>

                  <span className="mx-2">{item.quantity}</span>

                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => increaseQty(item.id)}
                  >+</button>

                  <button
                    className="btn btn-sm btn-danger ms-3"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <img
                src={item.image}
                alt={item.name}
                style={{ height: '60px', objectFit: 'cover' }}
              />
            </div>
          </li>
        ))}
      </ul>

      <h5>Total: ₦{total.toFixed(2)}</h5>

      <button className="btn btn-success" onClick={checkout}>
        Place Order
      </button>
    </div>
  );
}