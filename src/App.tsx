import { useState } from 'react';
import './App.css';
import { PRODUCTS, type Product } from './data';
import { useAuth } from './AuthContext';
import ProductDetailModal from './ProductDetailModal';
import CheckoutModal from './CheckoutModal';
import LoginPage from './LoginPage';

export interface CartItem extends Product {
  quantity: number;
}

function App() {
  const { user, logout, isAuthenticated } = useAuth();

  // Cart
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  // Wishlist
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());

  // Modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);

  // Search & filter
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  // View (products / wishlist page)
  const [view, setView] = useState<'store' | 'wishlist'>('store');

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchCat = filter === 'All' || p.category === filter;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const wishlistedProducts = PRODUCTS.filter(p => wishlist.has(p.id));

  // Cart helpers
  const addToCart = (product: Product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => setCart(prev => prev.filter(i => i.id !== id));

  const updateQuantity = (id: number, qty: number) => {
    if (qty === 0) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartQty = (id: number) => cart.find(i => i.id === id)?.quantity ?? 0;

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  // Wishlist helpers
  const toggleWishlist = (id: number) => {
    setWishlist(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  if (!isAuthenticated) return <LoginPage />;

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <div className="logo" onClick={() => setView('store')} style={{ cursor: 'pointer' }}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect width="40" height="40" rx="10" fill="url(#gradient)" />
                <path d="M12 20L18 26L28 14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="40" y2="40">
                    <stop offset="0%" stopColor="#667eea" />
                    <stop offset="100%" stopColor="#764ba2" />
                  </linearGradient>
                </defs>
              </svg>
              <h1>LuxeStore</h1>
            </div>

            {/* Search */}
            <div className="search-bar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="search-icon">
                <circle cx="11" cy="11" r="8" strokeWidth="2"/>
                <path d="M21 21L16.65 16.65" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => { setSearch(e.target.value); setView('store'); }}
              />
              {search && (
                <button className="search-clear" onClick={() => setSearch('')}>×</button>
              )}
            </div>

            {/* Nav actions */}
            <div className="header-actions">
              {/* Wishlist */}
              <button
                className={`icon-btn ${view === 'wishlist' ? 'active' : ''}`}
                onClick={() => { setView(v => v === 'wishlist' ? 'store' : 'wishlist'); setShowCart(false); }}
                title="Wishlist"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill={view === 'wishlist' ? 'currentColor' : 'none'} stroke="currentColor">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeWidth="2"/>
                </svg>
                {wishlist.size > 0 && <span className="badge">{wishlist.size}</span>}
              </button>

              {/* Cart */}
              <button className="cart-button" onClick={() => { setShowCart(s => !s); setView('store'); }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" strokeWidth="2"/>
                  <line x1="3" y1="6" x2="21" y2="6" strokeWidth="2"/>
                  <path d="M16 10a4 4 0 0 1-8 0" strokeWidth="2"/>
                </svg>
                {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
                <span className="cart-label">Cart</span>
              </button>

              {/* User */}
              <div className="user-menu">
                <div className="user-avatar">{user?.avatar}</div>
                <div className="user-dropdown">
                  <p className="user-name">{user?.name}</p>
                  <p className="user-email">{user?.email}</p>
                  <hr className="dropdown-divider" />
                  <button className="logout-btn" onClick={logout}>Sign Out</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Wishlist Page */}
      {view === 'wishlist' && (
        <section className="wishlist-page">
          <div className="container">
            <div className="wishlist-header">
              <h2>My Wishlist</h2>
              <span className="wishlist-count">{wishlist.size} items</span>
            </div>
            {wishlistedProducts.length === 0 ? (
              <div className="wishlist-empty">
                <span>🤍</span>
                <p>Your wishlist is empty.</p>
                <button className="btn btn-primary" onClick={() => setView('store')}>Browse Products</button>
              </div>
            ) : (
              <div className="products-grid">
                {wishlistedProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    isWishlisted={wishlist.has(product.id)}
                    onView={() => setSelectedProduct(product)}
                    onAddToCart={addToCart}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Store View */}
      {view === 'store' && (
        <>
          {/* Hero */}
          {!search && (
            <section className="hero">
              <div className="container">
                <div className="hero-content animate-fade-in">
                  <h2 className="hero-title">
                    Premium Tech<br />
                    <span className="gradient-text">Designed for You</span>
                  </h2>
                  <p className="hero-description">
                    Discover our curated collection of cutting-edge technology products that combine style, performance, and innovation.
                  </p>
                  <button className="btn btn-primary" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                    Explore Collection
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                      <path d="M7 3L14 10L7 17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Filters */}
          <section className="filters-section">
            <div className="container">
              {search && (
                <p className="search-results-info">
                  {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''} for "<strong>{search}</strong>"
                </p>
              )}
              <div className="filters">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn ${filter === cat ? 'active' : ''}`}
                    onClick={() => setFilter(cat)}
                  >{cat}</button>
                ))}
              </div>
            </div>
          </section>

          {/* Products */}
          <section className="products-section" id="products">
            <div className="container">
              {filteredProducts.length === 0 ? (
                <div className="no-results">
                  <span>🔍</span>
                  <p>No products found matching your search.</p>
                  <button className="btn btn-secondary" onClick={() => { setSearch(''); setFilter('All'); }}>Clear Filters</button>
                </div>
              ) : (
                <div className="products-grid">
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      isWishlisted={wishlist.has(product.id)}
                      onView={() => setSelectedProduct(product)}
                      onAddToCart={addToCart}
                      onToggleWishlist={toggleWishlist}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${showCart ? 'show' : ''}`}>
        <div className="cart-header">
          <h3>Shopping Cart</h3>
          <button className="close-cart" onClick={() => setShowCart(false)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M6 6L18 18M6 18L18 6" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor">
                <path d="M8 8H16L24 48H56L60 20H20" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="28" cy="56" r="4" strokeWidth="3"/>
                <circle cx="52" cy="56" r="4" strokeWidth="3"/>
              </svg>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>×</button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span className="total-price">${totalPrice.toFixed(2)}</span>
            </div>
            <button
              className="btn btn-primary checkout-btn"
              onClick={() => { setShowCart(false); setShowCheckout(true); }}
            >
              Proceed to Checkout
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                <path d="M7 3L14 10L7 17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Overlay for cart */}
      {showCart && <div className="overlay" onClick={() => setShowCart(false)} />}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          isWishlisted={wishlist.has(selectedProduct.id)}
          cartQty={cartQty(selectedProduct.id)}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
        />
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <CheckoutModal
          cart={cart}
          totalPrice={totalPrice}
          onClose={() => setShowCheckout(false)}
          onSuccess={clearCart}
        />
      )}
    </div>
  );
}

// ─── Product Card Component ───────────────────────────────────────────────────
interface CardProps {
  product: Product;
  index: number;
  isWishlisted: boolean;
  onView: () => void;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (id: number) => void;
}

function ProductCard({ product, index, isWishlisted, onView, onAddToCart, onToggleWishlist }: CardProps) {
  return (
    <div
      className="product-card animate-fade-in"
      style={{ animationDelay: `${index * 0.08}s` }}
      onClick={onView}
    >
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {product.badge && <div className="product-badge">{product.badge}</div>}
        <button
          className={`card-wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
          onClick={e => { e.stopPropagation(); onToggleWishlist(product.id); }}
          title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >{isWishlisted ? '❤️' : '🤍'}</button>
      </div>
      <div className="product-info">
        <div className="product-header">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-rating">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0L10.1 5.5L16 6.3L12 10.2L13 16L8 13.3L3 16L4 10.2L0 6.3L5.9 5.5L8 0Z"/>
            </svg>
            <span>{product.rating}</span>
            <span className="review-count-small">({product.reviewCount})</span>
          </div>
        </div>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <div className="price-col">
            <span className="product-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <button
            className="add-to-cart-btn"
            onClick={e => { e.stopPropagation(); onAddToCart(product); }}
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor">
              <path d="M3 3H5L7 13H17L19 6H6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="8" cy="17" r="1" fill="currentColor"/>
              <circle cx="16" cy="17" r="1" fill="currentColor"/>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
