import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle, CreditCard, Truck, ClipboardList, ShoppingBag, Calendar, Lock } from 'lucide-react';

const Checkout = () => {
  const { cartItems, cartTotal, placeOrder } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  // Route state to see if discount coupon was applied in the cart
  const couponApplied = location.state?.couponApplied || false;

  const shippingCost = cartTotal > 500 ? 0 : 50;
  const discountAmount = couponApplied ? Math.round(cartTotal * 0.2) : 0;
  const finalTotal = cartTotal - discountAmount + shippingCost;

  // Checkout Steps: 1 = Shipping, 2 = Payment, 3 = Confirmation
  const [step, setStep] = useState(1);
  const [placedOrderDetails, setPlacedOrderDetails] = useState(null);

  // Form State
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    phone: ''
  });
  
  const [paymentInfo, setPaymentInfo] = useState({
    method: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const [errors, setErrors] = useState({});

  const handleShippingChange = (e) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handlePaymentChange = (e) => {
    setPaymentInfo({
      ...paymentInfo,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateShipping = () => {
    const newErrors = {};
    if (!shippingInfo.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!shippingInfo.address.trim()) newErrors.address = 'Street Address is required';
    if (!shippingInfo.city.trim()) newErrors.city = 'City is required';
    if (!shippingInfo.zipCode.trim()) {
      newErrors.zipCode = 'ZIP Code is required';
    } else if (!/^\d{5,6}$/.test(shippingInfo.zipCode.trim())) {
      newErrors.zipCode = 'Invalid ZIP Code (must be 5-6 digits)';
    }
    if (!shippingInfo.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (!/^\+?[\d\s-]{10,15}$/.test(shippingInfo.phone.trim())) {
      newErrors.phone = 'Invalid Phone Number format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors = {};
    if (paymentInfo.method === 'card') {
      const cleanCard = paymentInfo.cardNumber.replace(/\s+/g, '');
      if (!cleanCard) {
        newErrors.cardNumber = 'Card Number is required';
      } else if (!/^\d{16}$/.test(cleanCard)) {
        newErrors.cardNumber = 'Card number must be 16 digits';
      }

      if (!paymentInfo.cardExpiry.trim()) {
        newErrors.cardExpiry = 'Expiry date is required';
      } else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(paymentInfo.cardExpiry.trim())) {
        newErrors.cardExpiry = 'Format must be MM/YY';
      }

      if (!paymentInfo.cardCvv.trim()) {
        newErrors.cardCvv = 'CVV is required';
      } else if (!/^\d{3}$/.test(paymentInfo.cardCvv.trim())) {
        newErrors.cardCvv = 'Must be 3 digits';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateShipping()) {
        setStep(2);
      }
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (validatePayment()) {
      const order = placeOrder(shippingInfo, paymentInfo);
      setPlacedOrderDetails(order);
      setStep(3); // success step
    }
  };

  // If order is placed successfully, render the Confirmation screen
  if (step === 3 && placedOrderDetails) {
    return (
      <div className="glass-card" style={{ maxWidth: '600px', margin: 'var(--spacing-lg) auto', padding: 'var(--spacing-lg)', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)', alignItems: 'center' }}>
        <CheckCircle size={64} style={{ color: 'var(--success)' }} />
        <h2 style={{ fontFamily: 'var(--font-primary)', fontSize: '1.8rem' }}>Order Placed Successfully!</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Thank you for shopping with us! Your order has been placed and is currently processing.
        </p>

        <div className="glass-card" style={{ width: '100%', padding: 'var(--spacing-md)', textAlign: 'left', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Order ID</span>
            <span style={{ fontWeight: '700', color: 'var(--primary)' }}>{placedOrderDetails.id}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Estimated Delivery</span>
            <span style={{ fontWeight: '600' }}>3-4 Business Days</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Shipping Address</span>
            <span style={{ textAlign: 'right', fontWeight: '500', maxWidth: '250px' }}>
              {placedOrderDetails.shippingInfo.fullName}<br />
              {placedOrderDetails.shippingInfo.address}, {placedOrderDetails.shippingInfo.city}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '8px', fontSize: '1.1rem', fontWeight: '700' }}>
            <span>Total Paid</span>
            <span>₹{placedOrderDetails.total}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', width: '100%', marginTop: 'var(--spacing-sm)' }}>
          <Link to="/orders" className="btn btn-secondary" style={{ flex: 1 }}>
            View Order History
          </Link>
          <Link to="/" className="btn btn-primary" style={{ flex: 1 }}>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      <h1 style={{ fontFamily: 'var(--font-primary)', fontSize: '2rem', marginBottom: 'var(--spacing-xs)' }}>
        Checkout Process
      </h1>

      {/* Progress Indicators */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 'var(--spacing-md)', margin: 'var(--spacing-sm) 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: step >= 1 ? 'var(--primary)' : 'var(--text-muted)', fontWeight: step >= 1 ? '700' : '400' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: step >= 1 ? 'var(--primary-light)' : 'var(--bg-tertiary)', border: `1px solid ${step >= 1 ? 'var(--primary)' : 'var(--border-color)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>1</div>
          <span>Shipping</span>
        </div>
        <div style={{ height: '1px', width: '60px', backgroundColor: 'var(--border-color)' }}></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: step >= 2 ? 'var(--primary)' : 'var(--text-muted)', fontWeight: step >= 2 ? '700' : '400' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: step >= 2 ? 'var(--primary-light)' : 'var(--bg-tertiary)', border: `1px solid ${step >= 2 ? 'var(--primary)' : 'var(--border-color)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>2</div>
          <span>Payment</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: 'var(--spacing-lg)' }} className="checkout-layout">
        {/* Step Content Card */}
        <div className="glass-card" style={{ padding: 'var(--spacing-md)' }}>
          {step === 1 ? (
            <div>
              <h3 style={{ fontFamily: 'var(--font-primary)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--spacing-md)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--spacing-xs)' }}>
                <Truck size={20} />
                <span>Shipping Details</span>
              </h3>

              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="John Doe"
                  className="input-field"
                  value={shippingInfo.fullName}
                  onChange={handleShippingChange}
                />
                {errors.fullName && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Street Address</label>
                <input
                  type="text"
                  name="address"
                  placeholder="123 Literary Way"
                  className="input-field"
                  value={shippingInfo.address}
                  onChange={handleShippingChange}
                />
                {errors.address && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.address}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="New York"
                    className="input-field"
                    value={shippingInfo.city}
                    onChange={handleShippingChange}
                  />
                  {errors.city && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">ZIP / Postal Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="10001"
                    className="input-field"
                    value={shippingInfo.zipCode}
                    onChange={handleShippingChange}
                  />
                  {errors.zipCode && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.zipCode}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="+1 (555) 019-2834"
                  className="input-field"
                  value={shippingInfo.phone}
                  onChange={handleShippingChange}
                />
                {errors.phone && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.phone}</span>}
              </div>

              <button onClick={handleNextStep} className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-xs)' }}>
                Continue to Payment
              </button>
            </div>
          ) : (
            <div>
              <h3 style={{ fontFamily: 'var(--font-primary)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--spacing-md)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--spacing-xs)' }}>
                <CreditCard size={20} />
                <span>Payment Method</span>
              </h3>

              <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                <label className="glass-card" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px', padding: 'var(--spacing-sm)', border: `1px solid ${paymentInfo.method === 'card' ? 'var(--primary)' : 'var(--border-color)'}`, backgroundColor: paymentInfo.method === 'card' ? 'var(--primary-light)' : 'var(--bg-secondary)', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="method"
                    value="card"
                    checked={paymentInfo.method === 'card'}
                    onChange={handlePaymentChange}
                    style={{ accentColor: 'var(--primary)' }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: '600', fontSize: '0.95rem' }}>Credit Card</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Secure checkout via card</span>
                  </div>
                </label>

                <label className="glass-card" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px', padding: 'var(--spacing-sm)', border: `1px solid ${paymentInfo.method === 'cod' ? 'var(--primary)' : 'var(--border-color)'}`, backgroundColor: paymentInfo.method === 'cod' ? 'var(--primary-light)' : 'var(--bg-secondary)', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="method"
                    value="cod"
                    checked={paymentInfo.method === 'cod'}
                    onChange={handlePaymentChange}
                    style={{ accentColor: 'var(--primary)' }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: '600', fontSize: '0.95rem' }}>Cash on Delivery</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pay cash upon shipment</span>
                  </div>
                </label>
              </div>

              {paymentInfo.method === 'card' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)', animation: 'fadeInUp 0.3s ease' }}>
                  <div className="form-group">
                    <label className="form-label">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="4111 2222 3333 4444"
                      maxLength="19"
                      className="input-field"
                      value={paymentInfo.cardNumber.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim()}
                      onChange={handlePaymentChange}
                    />
                    {errors.cardNumber && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.cardNumber}</span>}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
                    <div className="form-group">
                      <label className="form-label">Expiry Date</label>
                      <input
                        type="text"
                        name="cardExpiry"
                        placeholder="MM/YY"
                        maxLength="5"
                        className="input-field"
                        value={paymentInfo.cardExpiry}
                        onChange={handlePaymentChange}
                      />
                      {errors.cardExpiry && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.cardExpiry}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">CVV / CVN</label>
                      <input
                        type="password"
                        name="cardCvv"
                        placeholder="123"
                        maxLength="3"
                        className="input-field"
                        value={paymentInfo.cardCvv}
                        onChange={handlePaymentChange}
                      />
                      {errors.cardCvv && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.cardCvv}</span>}
                    </div>
                  </div>

                  <p style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)', margin: '4px 0' }}>
                    <Lock size={12} />
                    <span>Your checkout transmission is encrypted under SSL end-to-end.</span>
                  </p>
                </div>
              )}

              {paymentInfo.method === 'cod' && (
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', padding: 'var(--spacing-sm) 0', fontStyle: 'italic' }}>
                  No payment details are required now. You will pay cash once the delivery arrives at your door.
                </p>
              )}

              <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-md)' }}>
                <button onClick={() => setStep(1)} className="btn btn-secondary" style={{ flex: 1 }}>
                  Back to Shipping
                </button>
                <button onClick={handlePlaceOrder} className="btn btn-primary" style={{ flex: 2 }}>
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order review side column */}
        <aside style={{ height: 'fit-content' }}>
          <div className="glass-card" style={{ padding: 'var(--spacing-md)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
            <h3 style={{ fontFamily: 'var(--font-primary)', fontSize: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--spacing-xs)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ClipboardList size={18} />
              <span>Review Items</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '250px', overflowY: 'auto', paddingRight: '4px' }}>
              {cartItems.map((item) => (
                <div key={item.book.id} style={{ display: 'flex', gap: 'var(--spacing-xs)', alignItems: 'center' }}>
                  <img src={item.book.cover} alt={item.book.title} style={{ width: '40px', height: '55px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: '600', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.book.title}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</span>
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>₹{item.book.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', borderTop: '1px solid var(--border-color)', paddingTop: 'var(--spacing-sm)', marginTop: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Items Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              {couponApplied && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                  <span>Discount Applied</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                <span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', fontWeight: '800', borderTop: '1px solid var(--border-color)', paddingTop: '8px', marginTop: '4px' }}>
                <span>Grand Total</span>
                <span style={{ color: 'var(--primary)' }}>₹{finalTotal}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
