import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [ordersHistory, setOrdersHistory] = useState([]);

  // Load cart and orders from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('bookstore_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    const savedOrders = localStorage.getItem('bookstore_orders');
    if (savedOrders) {
      setOrdersHistory(JSON.parse(savedOrders));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('bookstore_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('bookstore_orders', JSON.stringify(ordersHistory));
  }, [ordersHistory]);

  const addToCart = (book, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.book.id === book.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.book.id === book.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { book, quantity }];
    });
  };

  const removeFromCart = (bookId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.book.id !== bookId));
  };

  const updateQuantity = (bookId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.book.id === bookId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const placeOrder = (shippingInfo, paymentInfo) => {
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 90000) + 10000}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      items: [...cartItems],
      total: cartTotal + 5.99, // total + shipping
      shippingInfo,
      paymentInfo: {
        method: paymentInfo.method,
        cardLast4: paymentInfo.cardNumber ? paymentInfo.cardNumber.slice(-4) : '****'
      },
      status: 'Processing'
    };

    setOrdersHistory((prevOrders) => [newOrder, ...prevOrders]);
    clearCart();
    return newOrder;
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.book.price * item.quantity, 0);

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    ordersHistory,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    placeOrder
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
