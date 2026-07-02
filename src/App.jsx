import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { BookProvider } from './context/BookContext';
import { CartProvider } from './context/CartContext';

// Common Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Listing from './pages/Listing';
import BookDetails from './pages/BookDetails';
import ShoppingCart from './pages/ShoppingCart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import OrderHistory from './pages/OrderHistory';

function App() {
  const [theme, setTheme] = useState('dark');

  // Load theme preference on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('bookstore_theme');
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Default to dark theme, which looks very premium
      setTheme('dark');
    }
  }, []);

  // Update theme attribute on root when theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bookstore_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <AuthProvider>
      <BookProvider>
        <CartProvider>
          <BrowserRouter>
            <div className="app-container">
              <Navbar theme={theme} toggleTheme={toggleTheme} />
              <main className="main-content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/books" element={<Listing />} />
                  <Route path="/books/:id" element={<BookDetails />} />
                  <Route path="/cart" element={<ShoppingCart />} />
                  <Route path="/checkout" element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  } />
                  <Route path="/login" element={<Login />} />
                  <Route path="/orders" element={
                    <ProtectedRoute>
                      <OrderHistory />
                    </ProtectedRoute>
                  } />
                </Routes>
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </CartProvider>
      </BookProvider>
    </AuthProvider>
  );
}

export default App;
