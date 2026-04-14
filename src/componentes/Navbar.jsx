import React from 'react'
import { NavLink } from 'react-router-dom'

export const Navbar = ({ cart }) => {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        Home
      </NavLink>
      <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        About
      </NavLink>
      <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        Login
      </NavLink>
      <NavLink to="/registation" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        Registration
      </NavLink>
      <NavLink to="/cart" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Cart</NavLink>
      <div className="cart-badge">
        Cart: {cart.length}
      </div>
    </nav>
  )
}
