import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { book, quantity } = item;

  return (
    <div className="cart-item-row">
      <div className="cart-item-info">
        <Link to={`/books/${book.id}`} className="cart-item-image-wrapper">
          <img src={book.cover} alt={book.title} className="cart-item-image" />
        </Link>
        <div className="cart-item-details">
          <span className="badge badge-primary" style={{ fontSize: '0.6rem', width: 'fit-content' }}>
            {book.category}
          </span>
          <Link to={`/books/${book.id}`} className="cart-item-title">
            {book.title}
          </Link>
          <p className="cart-item-author">by {book.author}</p>
        </div>
      </div>

      <div className="cart-item-price-unit">
        <span className="mobile-only-label">Price: </span>
        <span>₹{book.price}</span>
      </div>

      <div className="cart-item-qty-selector">
        <span className="mobile-only-label">Qty: </span>
        <div className="qty-controls">
          <button
            onClick={() => updateQuantity(book.id, quantity - 1)}
            className="qty-btn"
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span className="qty-number">{quantity}</span>
          <button
            onClick={() => updateQuantity(book.id, quantity + 1)}
            className="qty-btn"
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      <div className="cart-item-subtotal">
        <span className="mobile-only-label">Subtotal: </span>
        <span className="subtotal-price">₹{book.price * quantity}</span>
      </div>

      <div className="cart-item-delete">
        <button
          onClick={() => removeFromCart(book.id)}
          className="delete-btn"
          aria-label="Remove item"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
