import React, { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  // Carga inicial
  useEffect(() => {
    const stored = localStorage.getItem('cartItems');
    if (stored) setItems(JSON.parse(stored));
  }, []);

  // Persiste cambios
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(items));
  }, [items]);

  const addToCart = (product) => {
    setItems((curr) => [...curr, product]);
  };

  const removeFromCart = (id) => {
    setItems((curr) => curr.filter((p) => p.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
