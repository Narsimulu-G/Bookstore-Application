import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const BookCard = ({ book }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Stop navigation to details
    e.stopPropagation();
    if (book.inStock) {
      addToCart(book, 1);
    }
  };

  // Helper to generate stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={14} className="fill-star" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} style={{ position: 'relative', display: 'inline-block', width: '14px', height: '14px' }}>
            <Star size={14} style={{ color: 'var(--border-color)', position: 'absolute' }} />
            <div style={{ width: '50%', overflow: 'hidden', position: 'absolute' }}>
              <Star size={14} className="fill-star" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} size={14} style={{ color: 'var(--border-color)' }} />);
      }
    }
    return stars;
  };

  return (
    <Link to={`/books/${book.id}`} className="book-card-link">
      <div className="glass-card book-card">
        <div className="book-card-image-wrapper">
          <img src={book.cover} alt={book.title} className="book-card-image" loading="lazy" />
          {!book.inStock && <span className="out-of-stock-tag">Out of Stock</span>}
        </div>
        <div className="book-card-body">
          <span className="badge badge-primary" style={{ fontSize: '0.65rem', marginBottom: '6px' }}>
            {book.category}
          </span>
          <h3 className="book-card-title">{book.title}</h3>
          <p className="book-card-author">by {book.author}</p>
          <div className="book-card-meta">
            <div className="rating-stars" style={{ display: 'flex', alignItems: 'center' }}>
              {renderStars(book.rating)}
              <span className="rating-number">{book.rating}</span>
            </div>
          </div>
          <div className="book-card-footer">
            <span className="book-card-price">₹{book.price}</span>
            <button
              onClick={handleAddToCart}
              className={`btn btn-primary add-to-cart-btn ${!book.inStock ? 'disabled' : ''}`}
              disabled={!book.inStock}
              aria-label="Add to Cart"
            >
              <ShoppingCart size={16} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
