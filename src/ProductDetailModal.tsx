import { useState } from 'react';
import { Product, Review } from './data';
import { useAuth } from './AuthContext';

interface Props {
  product: Product;
  isWishlisted: boolean;
  cartQty: number;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: number) => void;
}

function StarRow({ rating, interactive = false, onChange }: { rating: number; interactive?: boolean; onChange?: (r: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="stars-row">
      {[1, 2, 3, 4, 5].map(s => (
        <span
          key={s}
          className={`star ${s <= (interactive ? (hovered || rating) : rating) ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
          onMouseEnter={() => interactive && setHovered(s)}
          onMouseLeave={() => interactive && setHovered(0)}
          onClick={() => interactive && onChange && onChange(s)}
        >★</span>
      ))}
    </div>
  );
}

export default function ProductDetailModal({ product, isWishlisted, cartQty, onClose, onAddToCart, onToggleWishlist }: Props) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>(product.reviews);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'reviews'>('overview');
  const [qty, setQty] = useState(1);

  const avgRating = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : product.rating;

  const hasReviewed = user ? reviews.some(r => r.userId === user.id) : false;

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newComment.trim()) return;
    const review: Review = {
      id: Date.now(),
      userId: user.id,
      userName: user.name,
      rating: newRating,
      comment: newComment.trim(),
      date: new Date().toISOString().split('T')[0],
    };
    setReviews(prev => [review, ...prev]);
    setNewComment('');
    setNewRating(5);
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card animate-fade-in" onClick={e => e.stopPropagation()}>
        {/* Close */}
        <button className="modal-close" onClick={onClose}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M6 6L18 18M6 18L18 6" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="modal-body">
          {/* Left: Image */}
          <div className="modal-image-wrap">
            <div className="modal-image">
              <img src={product.image} alt={product.name} />
            </div>
            {product.badge && <div className="product-badge modal-badge">{product.badge}</div>}
          </div>

          {/* Right: Info */}
          <div className="modal-info">
            <div className="modal-category">{product.category}</div>
            <h2 className="modal-title">{product.name}</h2>

            <div className="modal-rating-row">
              <StarRow rating={Math.round(avgRating)} />
              <span className="rating-val">{avgRating.toFixed(1)}</span>
              <span className="rating-count">({reviews.length} reviews)</span>
            </div>

            <div className="modal-price-row">
              <span className="modal-price">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="modal-original-price">${product.originalPrice.toFixed(2)}</span>
              )}
              {product.originalPrice && (
                <span className="modal-discount">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                </span>
              )}
            </div>

            <p className="modal-desc">{product.description}</p>

            <div className="modal-stock">
              <span className={product.stock > 5 ? 'in-stock' : 'low-stock'}>
                {product.stock > 5 ? `✓ In Stock (${product.stock} available)` : `⚠ Only ${product.stock} left`}
              </span>
            </div>

            {/* Qty + Actions */}
            <div className="modal-actions">
              <div className="qty-selector">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
              <button
                className="btn btn-primary modal-cart-btn"
                onClick={() => { for (let i = 0; i < qty; i++) onAddToCart(product); }}
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                  <path d="M3 3H5L7 13H17L19 6H6" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="8" cy="17" r="1" fill="currentColor"/>
                  <circle cx="16" cy="17" r="1" fill="currentColor"/>
                </svg>
                {cartQty > 0 ? `In Cart (${cartQty})` : 'Add to Cart'}
              </button>
              <button
                className={`wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
                onClick={() => onToggleWishlist(product.id)}
                title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                {isWishlisted ? '❤️' : '🤍'}
              </button>
            </div>

            {/* Tabs */}
            <div className="modal-tabs">
              {(['overview', 'specs', 'reviews'] as const).map(tab => (
                <button
                  key={tab}
                  className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === 'reviews' ? `Reviews (${reviews.length})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="tab-content">
              {activeTab === 'overview' && (
                <p className="modal-long-desc">{product.longDescription}</p>
              )}

              {activeTab === 'specs' && (
                <div className="specs-grid">
                  {product.specs.map(s => (
                    <div key={s.label} className="spec-row">
                      <span className="spec-label">{s.label}</span>
                      <span className="spec-value">{s.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="reviews-section">
                  {/* Submit review */}
                  {user && !hasReviewed && !submitted && (
                    <form className="review-form" onSubmit={submitReview}>
                      <p className="review-form-title">Share your experience</p>
                      <StarRow rating={newRating} interactive onChange={setNewRating} />
                      <textarea
                        placeholder="Write your review..."
                        value={newComment}
                        onChange={e => setNewComment(e.target.value)}
                        required
                        rows={3}
                      />
                      <button type="submit" className="btn btn-primary review-submit">Post Review</button>
                    </form>
                  )}
                  {submitted && <div className="review-thanks">✓ Thanks for your review!</div>}
                  {!user && <div className="review-login-note">Sign in to leave a review.</div>}
                  {hasReviewed && !submitted && <div className="review-login-note">You've already reviewed this product.</div>}

                  {/* Reviews list */}
                  <div className="reviews-list">
                    {reviews.length === 0 && <p className="no-reviews">No reviews yet.</p>}
                    {reviews.map(r => (
                      <div key={r.id} className="review-card">
                        <div className="review-header">
                          <div className="reviewer-avatar">{r.userName.split(' ').map(n => n[0]).join('')}</div>
                          <div className="reviewer-meta">
                            <span className="reviewer-name">{r.userName}</span>
                            <span className="review-date">{r.date}</span>
                          </div>
                          <StarRow rating={r.rating} />
                        </div>
                        <p className="review-comment">{r.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
