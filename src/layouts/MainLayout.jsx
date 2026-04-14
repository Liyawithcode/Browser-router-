import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from '../componentes/Navbar'
import { Footer } from '../componentes/Footer'

export const MainLayout = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const removeFromCart = (productToRemove) => {
    setCart((prevCart) => prevCart.filter(product => product.id !== productToRemove.id));
  };

  return (
    <div className="main-layout">
      {/* Pass cart to Navbar via props since it's a direct child, not a route */}
      <Navbar cart={cart} />
      <main className="content-container">
        {/* Pass state and methods to all route components via Outlet context */}
        <Outlet context={{ cart, addToCart, removeFromCart }} />
      </main>

      <Footer />
    </div>
  )
}
