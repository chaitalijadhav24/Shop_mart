import React from 'react';
import ProductList from './ProductList';

function CategoryPage({ category, products, addToCart }) {
  return (
    <div className="category-page">
      <h2>{category}</h2>
      <ProductList products={products} addToCart={addToCart} />
    </div>
  );
}

export default CategoryPage;