import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBooks } from '../context/BookContext';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, ArrowLeft, Calendar, FileText, Barcode, CheckCircle, HelpCircle } from 'lucide-react';
import ReviewList from '../components/ReviewList';
import '../styles/BookDetails.css';

const BookDetails = () => {
  const { id } = useParams();
  const { getBookById, addReviewToBook } = useBooks();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);

  const book = getBookById(id);

  // Reset quantity when book changes
  useEffect(() => {
    setQuantity(1);
    setAddedMessage(false);
  }, [id]);

  if (!book) {
    return (
      <div className="glass-card empty-results" style={{ maxWidth: '500px', margin: 'var(--spacing-xl) auto' }}>
        <HelpCircle size={48} style={{ color: 'var(--danger)' }} />
        <h2 style={{ fontFamily: 'var(--font-primary)' }}>Book Not Found</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          The book you are looking for does not exist or has been removed from our database.
        </p>
        <Link to="/books" className="btn btn-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleQtyChange = (val) => {
    const nextQty = quantity + val;
    if (nextQty >= 1 && nextQty <= 10) {
      setQuantity(nextQty);
    }
  };

  const handleAddToCart = () => {
    if (book.inStock) {
      addToCart(book, quantity);
      setAddedMessage(true);
      setTimeout(() => setAddedMessage(false), 3000);
    }
  };

  const handleAddReview = (reviewData) => {
    addReviewToBook(book.id, reviewData);
  };

  // Helper to render stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={16} className="fill-star" style={{ fill: 'var(--accent)' }} />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} style={{ position: 'relative', display: 'inline-block', width: '16px', height: '16px' }}>
            <Star size={16} style={{ color: 'var(--border-color)', position: 'absolute' }} />
            <div style={{ width: '50%', overflow: 'hidden', position: 'absolute' }}>
              <Star size={16} className="fill-star" style={{ fill: 'var(--accent)' }} />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} size={16} style={{ color: 'var(--border-color)' }} />);
      }
    }
    return stars;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      {/* Back Button */}
      <Link to="/books" className="btn btn-secondary" style={{ width: 'fit-content', padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
        <ArrowLeft size={16} />
        <span>Back to Catalog</span>
      </Link>

      <div className="book-details-layout">
        {/* Left cover art panel */}
        <div className="details-image-panel">
          <div className="details-cover-wrapper">
            <img src={book.cover} alt={book.title} className="details-cover-image" />
          </div>
        </div>

        {/* Right data details panel */}
        <div className="details-info-panel">
          <div className="details-header">
            <span className="badge badge-primary" style={{ width: 'fit-content', marginBottom: '4px' }}>
              {book.category}
            </span>
            <h1 className="details-title">{book.title}</h1>
            <p className="details-author">by {book.author}</p>
            
            <div className="details-rating-summary">
              <div className="rating-stars" style={{ display: 'inline-flex' }}>
                {renderStars(book.rating)}
              </div>
              <span className="details-rating-number">{book.rating}</span>
              <span className="details-rating-count">({book.reviews ? book.reviews.length : 0} reviews)</span>
            </div>
          </div>

          <div className="details-price-row">
            <span className="details-price">₹{book.price}</span>
            <span className={`details-stock-status ${book.inStock ? 'in-stock' : 'out-of-stock'}`}>
              {book.inStock ? '✓ In Stock' : '✕ Temporarily Out of Stock'}
            </span>
          </div>

          <p className="details-description">{book.description}</p>

          {/* Quantity and Cart Controls */}
          {book.inStock && (
            <div className="details-actions-card">
              <div className="details-qty-wrapper">
                <span className="details-qty-label">Quantity:</span>
                <div className="qty-controls">
                  <button onClick={() => handleQtyChange(-1)} className="qty-btn" disabled={quantity <= 1}>
                    -
                  </button>
                  <span className="qty-number" style={{ minWidth: '24px' }}>{quantity}</span>
                  <button onClick={() => handleQtyChange(1)} className="qty-btn" disabled={quantity >= 10}>
                    +
                  </button>
                </div>
              </div>

              <button onClick={handleAddToCart} className="btn btn-primary">
                <ShoppingCart size={18} />
                <span>Add to Cart</span>
              </button>

              {addedMessage && (
                <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', fontWeight: '500' }}>
                  <CheckCircle size={16} />
                  <span>Added successfully!</span>
                </span>
              )}
            </div>
          )}

          {/* Book Metadata Grid */}
          <div className="details-specs-grid">
            <div className="spec-item">
              <span className="spec-label">
                <Calendar size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                Published
              </span>
              <span className="spec-value">{book.publishedYear}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">
                <FileText size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                Format
              </span>
              <span className="spec-value">{book.pages} Pages (Paperback)</span>
            </div>
            <div className="spec-item" style={{ gridColumn: 'span 2' }}>
              <span className="spec-label">
                <Barcode size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                ISBN Numbers
              </span>
              <span className="spec-value">{book.isbn}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <ReviewList reviews={book.reviews} onAddReview={handleAddReview} />
    </div>
  );
};

export default BookDetails;
