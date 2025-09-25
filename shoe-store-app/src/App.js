import React, { useState } from 'react';
import './App.css';

const shoesData = [
  { id: 1, name: 'Nike Air Max', price: 120, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=200&q=80' },
  { id: 2, name: 'Adidas Ultra Boost', price: 150, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=200&q=80' },
  { id: 3, name: 'Puma RS-X', price: 100, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=200&q=80' },
  { id: 4, name: 'Reebok Classic', price: 80, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=200&q=80' },
];


function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => {
    const existingItem = cart.find(item => item.id === shoe.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...shoe, quantity: 1 }]);
    }
  };

  const removeFromCart = (shoe) => {
    const existingItem = cart.find(item => item.id === shoe.id);
    if (existingItem.quantity === 1) {
      setCart(cart.filter(item => item.id !== shoe.id));
    } else {
      setCart(cart.map(item =>
        item.id === shoe.id ? { ...item, quantity: item.quantity - 1 } : item
      ));
    }
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <div className="app-container">
      <div className="shoe-list">
        <h2>Available Shoes</h2>
        {shoesData.map(shoe => (
          <div key={shoe.id} className="shoe-item">
            <img src={shoe.image} alt={shoe.name} />
            <div className="shoe-details">
              <h3>{shoe.name}</h3>
              <p>${shoe.price}</p>
              <button onClick={() => addToCart(shoe)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Shopping Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map(item => (
            <div key={item.id} className="cart-item">
              <span>{item.name}</span>
              <span>Qty: {item.quantity}</span>
              <span>${item.price * item.quantity}</span>
              <button onClick={() => removeFromCart(item)}>-</button>
            </div>
          ))
        )}
        <div className="cart-summary">Total: ${getTotal()}</div>
      </div>
    </div>
  );
}

export default App;
