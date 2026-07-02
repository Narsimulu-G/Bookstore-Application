import React, { useState } from 'react';
import { Star, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ReviewList = ({ reviews = [], onAddReview }) => {
  const { isAuthenticated, user } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoveredStar, setHoveredStar] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      onAddReview({
        user: user.name,
        rating,
        comment
      });
      setComment('');
      setRating(5);
    }
  };

  const renderStars = (count, fillClass = "fill-star", clickHandler = null, hoverHandler = null) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const isFilled = hoverHandler ? i <= (hoveredStar || rating) : i <= count;
      stars.push(
        <Star
          key={i}
          size={hoverHandler ? 20 : 14}
          className={isFilled ? fillClass : ""}
          style={{
            color: isFilled ? 'var(--accent)' : 'var(--border-color)',
            cursor: clickHandler ? 'pointer' : 'default',
            fill: isFilled ? 'var(--accent)' : 'none'
          }}
          onClick={clickHandler ? () => clickHandler(i) : null}
          onMouseEnter={hoverHandler ? () => hoverHandler(i) : null}
          onMouseLeave={hoverHandler ? () => hoverHandler(0) : null}
        />
      );
    }
    return stars;
  };

  return (
    <div className="reviews-section">
      <h3 className="details-section-title">
        <MessageSquare size={20} />
        <span>Customer Reviews ({reviews.length})</span>
      </h3>

      {/* Write a Review Section */}
      <div className="glass-card write-review-card" style={{ marginBottom: 'var(--spacing-md)' }}>
        <h4 style={{ marginBottom: 'var(--spacing-xs)', fontFamily: 'var(--font-primary)' }}>Write a Review</h4>
        {isAuthenticated ? (
          <form onSubmit={handleSubmit} className="review-form">
            <div className="rating-select-group" style={{ marginBottom: 'var(--spacing-xs)' }}>
              <span className="form-label" style={{ marginRight: 'var(--spacing-sm)' }}>Your Rating:</span>
              <div className="stars-interactive" style={{ display: 'flex', gap: '4px' }}>
                {renderStars(rating, "fill-star", setRating, setHoveredStar)}
              </div>
            </div>
            <div className="form-group">
              <textarea
                placeholder="Share your thoughts about this book..."
                className="input-field"
                rows="3"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                style={{ resize: 'vertical' }}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
              Submit Review
            </button>
          </form>
        ) : (
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Please <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'underline' }}>Login</Link> to submit a review for this book.
          </p>
        )}
      </div>

      {/* Reviews list */}
      {reviews.length === 0 ? (
        <p className="no-reviews-msg" style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontStyle: 'italic' }}>
          No reviews yet. Be the first to share your experience!
        </p>
      ) : (
        <div className="reviews-list" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
          {reviews.map((rev) => (
            <div key={rev.id} className="review-item" style={{ paddingBottom: 'var(--spacing-sm)', borderBottom: '1px solid var(--border-color)' }}>
              <div className="review-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontWeight: '600', fontSize: '0.95rem' }}>{rev.user}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{rev.date}</span>
              </div>
              <div className="rating-stars" style={{ marginBottom: '6px' }}>
                {renderStars(rev.rating)}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{rev.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewList;
