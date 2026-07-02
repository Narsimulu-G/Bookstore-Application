import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { BookOpen, ShoppingCart, User, Sun, Moon, LogOut, History, LogIn } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <BookOpen size={28} style={{ color: 'var(--primary)' }} />
          <span>AuraBooks</span>
        </Link>

        <ul className="navbar-links">
          <li>
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/books" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Shop
            </NavLink>
          </li>
        </ul>

        <div className="nav-actions">
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="action-btn" aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Cart Icon */}
          <Link to="/cart" className="action-btn cart-icon-wrapper" aria-label="Shopping Cart">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>

          {/* User Menu */}
          {isAuthenticated ? (
            <div className="user-menu" ref={dropdownRef}>
              <button onClick={() => setDropdownOpen(!dropdownOpen)} className="user-menu-btn">
                <div className="avatar">{user.avatar}</div>
                <span>{user.name}</span>
              </button>
              {dropdownOpen && (
                <ul className="dropdown-menu">
                  <li className="dropdown-item" onClick={() => { setDropdownOpen(false); navigate('/orders'); }}>
                    <History size={16} />
                    <span>My Orders</span>
                  </li>
                  <div className="dropdown-divider"></div>
                  <li className="dropdown-item" onClick={handleLogout} style={{ color: 'var(--danger)' }}>
                    <LogOut size={16} />
                    <span>Logout</span>
                  </li>
                </ul>
              )}
            </div>
          ) : (
            <Link to="/login" className="user-menu-btn" style={{ textDecoration: 'none' }}>
              <LogIn size={16} />
              <span>Login</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
