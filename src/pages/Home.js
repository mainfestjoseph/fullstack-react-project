
import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export default function Home() {
  const { products } = useProducts();

  /* -----------------------------------
     REMOVE DUPLICATES BY PRODUCT ID
  ------------------------------------ */
  const uniqueProducts = [...new Map(
    products.map(p => [p.id, p])
  ).values()];
 
  const featuredProducts = uniqueProducts
    .filter(p => p.featured)
    .slice(0, 4);
 
  let homeProducts = uniqueProducts
    .filter(p => !p.featured)
    .slice(0, 12);

  // fallback if not enough non-featured
  if (homeProducts.length < 12) {
    homeProducts = uniqueProducts.slice(0, 12);
  }

  return (
    <>
      
      {featuredProducts.length > 0 && (
        <div
          id="homeCarousel"
          className="carousel slide mb-5"
          data-ride="carousel"
        >
          <ol className="carousel-indicators">
            {featuredProducts.map((_, i) => (
              <li
                key={i}
                data-target="#homeCarousel"
                data-slide-to={i}
                className={i === 0 ? 'active' : ''}
              />
            ))}
          </ol>

          <div className="carousel-inner">
            {featuredProducts.map((p, i) => (
              <div
                key={p.id}
                className={`carousel-item ${i === 0 ? 'active' : ''}`}
              >
                <img
                  src={p.image}
                  className="d-block w-100"
                  alt={p.name}
                  style={{ height: '400px', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      'https://via.placeholder.com/1200x400?text=No+Image';
                  }}
                />

                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                  <h4>{p.name}</h4>
                  <p>{p.brand}  ₦{p.price}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            className="carousel-control-prev"
            href="#homeCarousel"
            role="button"
            data-slide="prev"
          >
            <span className="carousel-control-prev-icon" />
          </a>

          <a
            className="carousel-control-next"
            href="#homeCarousel"
            role="button"
            data-slide="next"
          >
            <span className="carousel-control-next-icon" />
          </a>
        </div>
      )}

      {/* ================= PRODUCTS GRID ================= */}
      <h3 className="mb-4 text-center">Our Products</h3>

      <div className="row">
        {homeProducts.length > 0 ? (
          homeProducts.map(product => (
            <div className="col-md-3 mb-4" key={product.id}>
              <div className="card h-100 shadow-sm">
                <div style={{ height: '200px', overflow: 'hidden' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        'https://via.placeholder.com/300x200?text=No+Image';
                    }}
                  />
                </div>

                <div className="card-body d-flex flex-column">
                  <h5>{product.name}</h5>
                  <p className="text-muted mb-1">{product.brand}</p>
                  <p className="text-primary font-weight-bold">
                    ₦{typeof product.price === 'number'
                      ? product.price.toFixed(2)
                      : product.price}
                  </p>

                  <Link
                    to={`/products/${product.id}`}
                    className="btn btn-primary mt-auto btn-block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="alert alert-info text-center">
              No products available
            </div>
          </div>
        )}
      </div>
    </>
  );
}
