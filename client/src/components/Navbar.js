import React from 'react';
import { NavLink } from 'react-router-dom';
// tabs for the website page 
export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <NavLink to="/" className="brand">
          <span className="brand-badge">AP</span>
          <span className="brand-text">Auto Parts Marketplace</span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/buy" className="nav-link">
            Buy
          </NavLink>
          <NavLink to="/sell" className="nav-link nav-cta">
            Sell
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
