import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-info">
          <Link to="/" className="footer-logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={24} style={{ color: 'var(--primary)' }} />
            <span>AuraBooks</span>
          </Link>
          <p className="footer-desc">
            Your destination for premium reading material. Browse, order, and dive into spectacular narratives with our hand-curated catalog.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Discover</h4>
          <ul className="footer-links">
            <li><Link to="/books" className="footer-link">All Books</Link></li>
            <li><Link to="/books?category=Fiction" className="footer-link">Fiction</Link></li>
            <li><Link to="/books?category=Sci-Fi" className="footer-link">Sci-Fi</Link></li>
            <li><Link to="/books?category=Non-Fiction" className="footer-link">Non-Fiction</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Help & Support</h4>
          <ul className="footer-links">
            <li><a href="#" className="footer-link">FAQs</a></li>
            <li><a href="#" className="footer-link">Shipping Policy</a></li>
            <li><a href="#" className="footer-link">Terms of Service</a></li>
            <li><a href="#" className="footer-link">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col-title">Newsletter</h4>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <p className="footer-desc" style={{ fontSize: '0.85rem' }}>
              Subscribe to get notified about new releases and special discounts.
            </p>
            <div className="newsletter-input-group">
              <input
                type="email"
                placeholder="Your email address"
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="newsletter-btn">
                Join
              </button>
            </div>
            {subscribed && (
              <p style={{ color: 'var(--success)', fontSize: '0.8rem', marginTop: '4px' }}>
                🎉 Successfully subscribed to newsletter!
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} AuraBooks. All rights reserved.</p>
        <p>Built with ❤️ using React & Vite</p>
      </div>
    </footer>
  );
};

export default Footer;
