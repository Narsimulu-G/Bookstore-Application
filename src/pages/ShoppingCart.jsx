import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { ArrowRight, ShoppingBag, Trash2, ArrowLeft, Tag } from 'lucide-react';

const ShoppingCart = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponError, setCouponError] = useState('');

  const shippingCost = cartTotal > 500 ? 0 : 50;
  const discountRate = appliedCoupon === 'AURA20' ? 0.2 : 0;
  const discountAmount = Math.round(cartTotal * discountRate);
  const finalTotal = cartTotal - discountAmount + shippingCost;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'AURA20') {
      setAppliedCoupon('AURA20');
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code. Try "AURA20" for 20% off!');
      setAppliedCoupon('');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon('');
    setCouponCode('');
  };

  if (cartItems.length === 0) {
    return (
      <div className="glass-card empty-results" style={{ maxWidth: '500px', margin: 'var(--spacing-xl) auto' }}>
        <ShoppingBag size={48} style={{ color: 'var(--text-muted)' }} />
        <h2 style={{ fontFamily: 'var(--font-primary)' }}>Your Cart is Empty</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Looks like you haven't added any books to your cart yet. Take a look at our catalog to find your next great read!
        </p>
        <Link to="/books" className="btn btn-primary">
          Browse Books
        </Link>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      <h1 style={{ fontFamily: 'var(--font-primary)', fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>
        Your Shopping Cart
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--spacing-lg)' }} className="cart-page-layout">
        {/* Cart Items List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <div className="glass-card" style={{ padding: 'var(--spacing-md)' }}>
            {/* Headers for desktop */}
            <div className="cart-item-row" style={{ borderBottom: '2px solid var(--border-color)', fontWeight: '700', fontSize: '0.85rem', color: 'var(--text-secondary)', paddingBottom: 'var(--spacing-xs)', display: 'grid' }}>
              <div>Book Details</div>
              <div className="desktop-only">Price</div>
              <div className="desktop-only">Quantity</div>
              <div className="desktop-only">Subtotal</div>
              <div>Actions</div>
            </div>

            <div className="cart-items-list" style={{ marginTop: 'var(--spacing-xs)' }}>
              {cartItems.map((item) => (
                <CartItem key={item.book.id} item={item} />
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--spacing-md)', paddingTop: 'var(--spacing-md)', borderTop: '1px solid var(--border-color)' }}>
              <Link to="/books" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                <ArrowLeft size={16} />
                <span>Continue Shopping</span>
              </Link>
              <button onClick={clearCart} className="btn btn-danger" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                <Trash2 size={16} />
                <span>Clear Cart</span>
              </button>
            </div>
          </div>

          {/* Promo code card */}
          <div className="glass-card" style={{ padding: 'var(--spacing-md)' }}>
            <h4 style={{ marginBottom: 'var(--spacing-xs)', fontFamily: 'var(--font-primary)' }}>Promo Code</h4>
            {!appliedCoupon ? (
              <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: 'var(--spacing-xs)' }}>
                <input
                  type="text"
                  placeholder="Enter code (e.g. AURA20)"
                  className="input-field"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{ flex: 1, padding: '0.5rem 0.8rem', fontSize: '0.9rem' }}
                />
                <button type="submit" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                  Apply
                </button>
              </form>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--success-light)', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <span style={{ color: 'var(--success)', fontWeight: '600', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Tag size={16} />
                  <span>Coupon "AURA20" Applied (20% off!)</span>
                </span>
                <button onClick={handleRemoveCoupon} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600' }}>
                  Remove
                </button>
              </div>
            )}
            {couponError && (
              <p style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '6px' }}>{couponError}</p>
            )}
          </div>
        </div>

        {/* Order Summary Drawer Panel */}
        <aside style={{ height: 'fit-content' }}>
          <div className="glass-card" style={{ padding: 'var(--spacing-md)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
            <h3 style={{ fontFamily: 'var(--font-primary)', fontSize: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--spacing-xs)' }}>
              Order Summary
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.95rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                <span style={{ fontWeight: '600' }}>₹{cartTotal}</span>
              </div>

              {appliedCoupon && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                  <span>Discount (20%)</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                <span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}</span>
              </div>
              
              {shippingCost > 0 && (
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '-8px' }}>
                  Add <b>₹{500 - cartTotal}</b> more for FREE shipping!
                </p>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: '800', borderTop: '1px solid var(--border-color)', paddingTop: 'var(--spacing-sm)', marginTop: '4px' }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>₹{finalTotal}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout', { state: { couponApplied: !!appliedCoupon } })}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.8rem', marginTop: 'var(--spacing-xs)' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ShoppingCart;
