import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'

export const HomePage = () => {
  const { addToCart } = useOutletContext();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);
  return (
    <div className="home-container">
      <div className="hero-section">
        <h2>Welcome to Our Premium Shop</h2>
        <p>Discover our exclusive products curated just for you using custom hooks.</p>
      </div>

      {loading && <div className="loader">Loading products...</div>}
      {error && <div className="error">{error}</div>}

      {!loading && !error && (
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-wrapper">
                <img src={product.image || `https://picsum.photos/seed/${product.id}/200/200`} alt={product.title} className="product-image" />
              </div>
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-price">
                  {product.price ? `${product.price.toFixed(2)}` : product.body?.substring(0, 50) + '...'}
                </p>
                <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
