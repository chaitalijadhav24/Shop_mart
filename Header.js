import React from 'react';
import { Link } from 'react-router-dom';

function Header({ cartItemCount, toggleCart, categories }) {
  return (
    <header>
      <h1>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
          Shopify
        </Link>
      </h1>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          {categories.map((category) => (
            <li key={category}>
              <Link to={`/${category.toLowerCase().replace(/\s/g, '-')}`}>
                {category}
              </Link>
            </li>
          ))}
          {/* Add more navigation links as needed */}
        </ul>
      </nav>
      <div className="cart-icon" onClick={toggleCart}>
        🛒
        {cartItemCount > 0 && <span>{cartItemCount}</span>}
      </div>
    </header>
  );
}

export default Header;