import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header';
import ProductList from './ProductList';
import CartSidebar from './CartSidebar';
import CategoryPage from './CategoryPage';
import './App.css'; // Make sure to import your CSS

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Example product data
  const allProducts = [
    {
      id: 1,
      name: 'Smartwatch X',
      category: 'Electronics',
      price: 199.99,
      image: 'https://gourban.in/cdn/shop/files/Pulse.jpg?v=1749553994&width=2048',
      description: 'Advanced fitness tracking and smart notifications.',
    },
    {
      id: 2,
      name: 'Floral Summer Dress',
      category: 'Women Wear',
      price: 49.99,
      image: 'https://www.vastranand.in/cdn/shop/files/2_b46fa9ab-1f2b-4128-b8b0-afb513d90588.jpg?v=1743075009&width=1080',
      description: 'Light and airy floral dress for summer.',
    },
    {
      id: 3,
      name: 'Men\'s Denim Jacket',
      category: 'Men Wear',
      price: 79.99,
      image: 'https://img.tatacliq.com/images/i16//450Wx545H/MP000000021391954_450Wx545H_202403010249503.jpeg',
      description: 'Classic denim jacket, perfect for any occasion.',
    },
    {
      id: 4,
      name: 'Leather Handbag',
      category: 'Bags',
      price: 129.99,
      image: 'https://sreeleathers.com/cdn/shop/files/563717_1240_6_copy_800x.jpg?v=1693059290',
      description: 'Stylish leather handbag with multiple compartments.',
    },
    {
      id: 5,
      name: 'Running Shoes',
      category: 'Shoes',
      price: 89.99,
      image: 'https://m.media-amazon.com/images/I/61%200xMyEzTL.jpg',
      description: 'Comfortable and supportive running shoes.',
    },
    {
      id: 6,
      name: 'Statement Necklace',
      category: 'Accessories',
      price: 29.99,
      image: 'https://5.imimg.com/data5/ANDROID/Default/2023/3/PG/XH/UH/133725970/product-jpeg-500x500.jpg',
      description: 'Elegant statement necklace to complete your look.',
    },
    {
      id: 7,
      name: 'Bluetooth Headphones',
      category: 'Electronics',
      price: 69.99,
      image: 'https://5.imimg.com/data5/VM/BE/LQ/SELLER-65538252/sound-one-bt-06-bluetooth-headphones-red-.jpg',
      description: 'High-quality sound with wireless convenience.',
    },
    {
      id: 8,
      name: 'Pencil Skirt',
      category: 'Women Wear',
      price: 34.99,
      image: 'https://5.imimg.com/data5/SELLER/Default/2023/4/298297309/RN/XH/FR/117237352/black-exude-leadership-solid-4-way-stretch-pencil-skirt.jpg',
      description: 'Formal and stylish pencil skirt.',
    },
    {
      id: 9,
      name: 'Graphic T-Shirt',
      category: 'Men Wear',
      price: 24.99,
      image: 'https://www.indianterrain.com/cdn/shop/files/ITMTS01966SS-Black_01_9311cfd4-1e65-4c18-ab4b-5133a2813c6c.jpg?v=1729094189',
      description: 'Comfortable cotton t-shirt with a unique graphic.',
    },
    {
      id: 10,
      name: 'Backpack',
      category: 'Bags',
      price: 59.99,
      image: 'https://m.media-amazon.com/images/I/51eJn0j5A+L._UY1100_.jpg',
      description: 'Durable backpack for everyday use.',
    },
    {
      id: 11,
      name: 'High Heels',
      category: 'Shoes',
      price: 99.99,
      image: 'https://cdn.shopify.com/s/files/1/0254/5883/5510/files/stilettos_c0a80870-1211-4bbc-a972-07f75e7440d0.jpg?v=1747293519',
      description: 'Elegant high heels for special occasions.',
    },
    {
      id: 12,
      name: 'Sunglasses',
      category: 'Accessories',
      price: 19.99,
      image: 'https://rukminim2.flixcart.com/image/368/490/xif0q/sunglass/a/o/s/57-vc-s13835-vincent-chase-original-imahyrrsgfme4vwt.jpeg?q=90&crop=false',
      description: 'Stylish sunglasses with UV protection.',
    },
    {
      id: 13,
      name: 'Hairbands',
      category: 'Accessories',
      price: 25.99,
      image: 'https://image.made-in-china.com/2f0j00UGWkLIEhougt/Floral-Shape-Crystal-Hair-Band-Hairband-Bridal-Wedding-Hair-Ornaments-for-Wholesale.webp',
      description: 'Stylish sunglasses with UV protection.',
    },
    {
      id: 14,
      name: 'Laptop',
      category: 'Electronics',
      price: 98.99,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm6vr4L3FmLFUV39PnvLsjeqt4ibSPhVjWVA&s',
      description: 'Stylish sunglasses with UV protection.',
    },
    {
      id: 15,
      name: 'Saree',
      category: 'Women Wear',
      price: 56.99,
      image: 'https://suemue.in/cdn/shop/files/Kakoli_Saree_Set_1.webp?v=1740577292&width=1445',
      description: 'Stylish sunglasses with UV protection.',
    },
    {
      id: 16,
      name: 'Formal Shirts',
      category: 'Men Wear',
      price: 65.99,
      image: 'https://rukminim2.flixcart.com/image/850/1000/xif0q/shirt/g/d/r/xl-sky-plain-shirt-s-sonek-original-imagksuxcypzfemk.jpeg?q=90&crop=false',
      description: 'Stylish sunglasses with UV protection.',
    },
     {
      id: 17,
      name: 'Trolly Bags',
      category: 'Bags',
      price: 45.99,
      image: 'https://sanushaa.in/wp-content/uploads/2022/01/blue1-1024x683.jpg',
      description: 'Stylish sunglasses with UV protection.',
    },
    {
      id: 18,
      name: 'Trolly Bags',
      category: 'Shoes',
      price: 34.99,
      image: 'https://images.meesho.com/images/products/103772219/sjeqh_512.webp?width=512',
      description: 'Stylish sunglasses with UV protection.',
    },
  ];

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
    setIsCartOpen(true); // Open cart when item is added
  };

  const updateQuantity = (id, change) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  // Get unique categories for navigation
  const categories = [...new Set(allProducts.map((p) => p.category))];

  return (
    <Router>
      <div className="App">
        <Header cartItemCount={cartItems.length} toggleCart={toggleCart} categories={categories} />
        <Routes>
          <Route path="/" element={<ProductList products={allProducts} addToCart={addToCart} />} />
          {categories.map((category) => (
            <Route
              key={category}
              path={`/${category.toLowerCase().replace(/\s/g, '-')}`}
              element={
                <CategoryPage
                  category={category}
                  products={allProducts.filter((p) => p.category === category)}
                  addToCart={addToCart}
                />
              }
            />
          ))}
          {/* Add more routes here for individual product pages, checkout, etc. */}
        </Routes>
        <CartSidebar
          cartItems={cartItems}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          isCartOpen={isCartOpen}
          toggleCart={toggleCart}
        />
      </div>
    </Router>
  );
}

export default App;