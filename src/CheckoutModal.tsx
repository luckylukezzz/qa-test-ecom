import { useState } from 'react';
import { CartItem } from './App';

interface Props {
  cart: CartItem[];
  totalPrice: number;
  onClose: () => void;
  onSuccess: () => void;
}

type Step = 'shipping' | 'summary' | 'confirmation';

export default function CheckoutModal({ cart, totalPrice, onClose, onSuccess }: Props) {
  const [step, setStep] = useState<Step>('shipping');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    address: '', city: '', state: '', zip: '', country: 'United States',
  });
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim()) e.lastName = 'Required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.address.trim()) e.address = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.zip.trim()) e.zip = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const update = (k: keyof typeof form, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: undefined }));
  };

  const shipping = 9.99;
  const tax = totalPrice * 0.08;
  const grand = totalPrice + shipping + tax;

  if (step === 'confirmation') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-card checkout-card animate-fade-in" onClick={e => e.stopPropagation()}>
          <div className="confirmation-screen">
            <div className="confirm-icon">✓</div>
            <h2>Order Placed!</h2>
            <p>Thank you, {form.firstName}! Your order has been confirmed.</p>
            <p className="confirm-sub">A confirmation email will be sent to <strong>{form.email}</strong></p>
            <div className="confirm-order">
              <div className="confirm-row"><span>Order Total</span><span className="gradient-text">${grand.toFixed(2)}</span></div>
              <div className="confirm-row"><span>Delivery to</span><span>{form.address}, {form.city}</span></div>
              <div className="confirm-row"><span>Estimated Delivery</span><span>3–5 business days</span></div>
            </div>
            <button className="btn btn-primary" onClick={() => { onSuccess(); onClose(); }}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card checkout-card animate-fade-in" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M6 6L18 18M6 18L18 6" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Progress */}
        <div className="checkout-progress">
          <div className={`progress-step ${step === 'shipping' ? 'active' : 'done'}`}>
            <span>1</span> Shipping
          </div>
          <div className="progress-line" />
          <div className={`progress-step ${step === 'summary' ? 'active' : step === 'confirmation' ? 'done' : ''}`}>
            <span>2</span> Summary
          </div>
        </div>

        {step === 'shipping' && (
          <div className="checkout-step">
            <h3 className="checkout-title">Shipping Information</h3>
            <div className="checkout-form">
              <div className="form-row">
                <div className={`form-group ${errors.firstName ? 'has-error' : ''}`}>
                  <label>First Name</label>
                  <input value={form.firstName} onChange={e => update('firstName', e.target.value)} placeholder="John" />
                  {errors.firstName && <span className="field-error">{errors.firstName}</span>}
                </div>
                <div className={`form-group ${errors.lastName ? 'has-error' : ''}`}>
                  <label>Last Name</label>
                  <input value={form.lastName} onChange={e => update('lastName', e.target.value)} placeholder="Doe" />
                  {errors.lastName && <span className="field-error">{errors.lastName}</span>}
                </div>
              </div>
              <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                <label>Email Address</label>
                <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="john@example.com" />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
              <div className={`form-group ${errors.address ? 'has-error' : ''}`}>
                <label>Street Address</label>
                <input value={form.address} onChange={e => update('address', e.target.value)} placeholder="123 Main St" />
                {errors.address && <span className="field-error">{errors.address}</span>}
              </div>
              <div className="form-row">
                <div className={`form-group ${errors.city ? 'has-error' : ''}`}>
                  <label>City</label>
                  <input value={form.city} onChange={e => update('city', e.target.value)} placeholder="New York" />
                  {errors.city && <span className="field-error">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input value={form.state} onChange={e => update('state', e.target.value)} placeholder="NY" />
                </div>
                <div className={`form-group ${errors.zip ? 'has-error' : ''}`}>
                  <label>ZIP Code</label>
                  <input value={form.zip} onChange={e => update('zip', e.target.value)} placeholder="10001" />
                  {errors.zip && <span className="field-error">{errors.zip}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>Country</label>
                <select value={form.country} onChange={e => update('country', e.target.value)}>
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                  <option>Australia</option>
                  <option>India</option>
                  <option>Germany</option>
                  <option>France</option>
                </select>
              </div>
              <button
                className="btn btn-primary checkout-next-btn"
                onClick={() => { if (validate()) setStep('summary'); }}
              >
                Continue to Summary
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                  <path d="M7 3L14 10L7 17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        )}

        {step === 'summary' && (
          <div className="checkout-step">
            <h3 className="checkout-title">Order Summary</h3>
            <div className="summary-items">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.name} />
                  <div className="summary-item-info">
                    <span className="summary-item-name">{item.name}</span>
                    <span className="summary-item-qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="summary-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="summary-ship-to">
              <p><strong>Ship to:</strong> {form.firstName} {form.lastName}, {form.address}, {form.city}, {form.state} {form.zip}, {form.country}</p>
            </div>
            <div className="order-totals">
              <div className="total-row"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
              <div className="total-row"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
              <div className="total-row"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
              <div className="total-row grand-total"><span>Total</span><span className="gradient-text">${grand.toFixed(2)}</span></div>
            </div>
            <div className="summary-actions">
              <button className="btn btn-secondary" onClick={() => setStep('shipping')}>← Back</button>
              <button className="btn btn-primary" onClick={() => setStep('confirmation')}>
                Place Order
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                  <path d="M7 3L14 10L7 17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
