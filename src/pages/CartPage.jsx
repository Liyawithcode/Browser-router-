import React from 'react';
import { useOutletContext } from 'react-router-dom';

export const CartPage = () => {
    const { cart, removeFromCart } = useOutletContext();

    return (
        <div className="page-container">
            <h2 className="page-title">Your Cart</h2>
            {cart.length === 0 ? (
                <p className="page-desc">Your cart is currently empty.</p>
            ) : (
                <div className="cart-items">
                    {cart.map((product, index) => (
                        <div key={index} className="product-card" style={{ marginBottom: '15px', display: 'flex', flexDirection: 'row', gap: '20px', alignItems: 'center', padding: '15px' }}>
                            <div className="product-image-wrapper" style={{ width: '100px', height: '100px', flexShrink: 0, margin: 0, borderRadius: '12px', overflow: 'hidden' }}>
                                <img
                                    src={product.image || `https://picsum.photos/seed/${product.id}/200/200`}
                                    alt={product.title}
                                    className="product-image"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <div className="product-info" style={{ textAlign: 'left', flexGrow: 1 }}>
                                <h3 className="product-title">{product.title}</h3>
                                <p className="product-price" style={{ margin: 0 }}>
                                    {product.price ? `$ ${product.price.toFixed(2)}` : 'Pricing unavailable'}
                                </p>
                                <button className="add-to-cart-btn" onClick={() => removeFromCart(product)}>
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
