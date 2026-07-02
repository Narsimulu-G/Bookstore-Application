import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle, Package, ArrowRight, ShoppingBag } from 'lucide-react';

const OrderHistory = () => {
  const { ordersHistory } = useCart();

  if (ordersHistory.length === 0) {
    return (
      <div className="glass-card empty-results" style={{ maxWidth: '500px', margin: 'var(--spacing-xl) auto' }}>
        <ShoppingBag size={48} style={{ color: 'var(--text-muted)' }} />
        <h2 style={{ fontFamily: 'var(--font-primary)' }}>No Orders Yet</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          You haven't placed any orders with this account yet. Time to fill your bookshelves with great reads!
        </p>
        <Link to="/books" className="btn btn-primary">
          Browse Books
        </Link>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      <h1 style={{ fontFamily: 'var(--font-primary)', fontSize: '2rem', marginBottom: 'var(--spacing-xs)' }}>
        Your Order History
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '-10px', marginBottom: 'var(--spacing-sm)' }}>
        Track progress and review receipt details for all your past bookstore orders.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
        {ordersHistory.map((order) => (
          <div key={order.id} className="glass-card" style={{ padding: 'var(--spacing-md)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
            {/* Header info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--spacing-xs)', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>ORDER NUMBER</span>
                <span style={{ fontWeight: '700', color: 'var(--primary)', fontFamily: 'var(--font-primary)' }}>{order.id}</span>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>DATE PLACED</span>
                <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{order.date}</span>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>TOTAL AMOUNT</span>
                <span style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--text-primary)' }}>₹{order.total}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={12} />
                  <span>{order.status}</span>
                </span>
              </div>
            </div>

            {/* List of items inside order */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Items Ordered</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
                    <div style={{ display: 'flex', gap: 'var(--spacing-xs)', alignItems: 'center' }}>
                      <img src={item.book.cover} alt={item.book.title} style={{ width: '30px', height: '40px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
                      <span style={{ fontWeight: '600' }}>{item.book.title}</span>
                      <span style={{ color: 'var(--text-muted)' }}>x {item.quantity}</span>
                    </div>
                    <span>₹{item.book.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated order tracker */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 'var(--spacing-md)', marginTop: 'var(--spacing-xs)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 'var(--spacing-sm)' }}>Delivery Tracker</span>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto' }}>
                {/* Connecting bar */}
                <div style={{ position: 'absolute', top: '12px', left: '10px', right: '10px', height: '3px', backgroundColor: 'var(--border-color)', zIndex: 1 }}>
                  <div style={{ height: '100%', width: '33%', backgroundColor: 'var(--primary)', zIndex: 1 }}></div>
                </div>

                {/* Nodes */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', zIndex: 2, position: 'relative' }}>
                  <div style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', border: '2px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                    <Package size={14} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Ordered</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', zIndex: 2, position: 'relative' }}>
                  <div style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', border: '2px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                    <Clock size={14} />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Shipping</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', zIndex: 2, position: 'relative' }}>
                  <div style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', border: '2px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                    <CheckCircle size={14} />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Delivered</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
