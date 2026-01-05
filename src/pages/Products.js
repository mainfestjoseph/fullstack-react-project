
import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';

export default function Products() {
  const { products, addToCart, deleteProduct } = useProducts();
  const { user } = useAuth();

  return (
    <>
      <div className="d-flex mb-3">
        {user && (
          <Link to="/products/new" className="btn btn-primary mr-2">
            Add Product
          </Link>
        )}
      </div>

      <div className="row">
        {products.map((p) => (
          <div className="col-md-3 mb-4" key={p.id}>
            <div className="card h-100">
              <img
                src={p.image}
                className="card-img-top"
                alt={p.name}
                style={{ height: "150px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.name}</h5>

                <p className="card-text">
                  {p.brand} ₦ {p.price}
                </p>

                <div className="mt-auto d-flex justify-content-between">
                  <Link
                    to={`/products/${p.id}`}
                    className="btn btn-sm btn-outline-primary"
                  >
                    Details
                  </Link>

                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => addToCart(p)}
                  >
                    Add to Cart
                  </button>

                  {/* {user && (
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => {
                        if (window.confirm('Delete this product?')) {
                          deleteProduct(p.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  )} */}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

