import { useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'

import {
  FiArrowDownRight,
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiHeart,
  FiInstagram,
  FiMenu,
  FiMinus,
  FiPlus,
  FiShield,
  FiShoppingBag,
  FiTrash2,
  FiTruck,
  FiX,
} from 'react-icons/fi'
import { useCart } from './CartContext.jsx'
import { imageUrl, products } from './products.js'
import Tushar from 'react'
const categories = ['All pieces', 'Outerwear', 'Knitwear', 'Layers', 'Accessories']

function Header() {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <Tushar />
      <div className="announcement text-center">A little warmth, on us — free shipping over $150 <span>✳</span></div>
      <header className="site-header">
        <div className="header-inner">
          <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
          <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            <NavLink to="/" onClick={() => setMenuOpen(false)}>Shop</NavLink>
            <a href="/#our-story" onClick={() => setMenuOpen(false)}>Our story</a>
            <a href="/#journal" onClick={() => setMenuOpen(false)}>The journal</a>
          </nav>
          <Link className="wordmark" to="/" aria-label="Northline home">northline<span>®</span></Link>
          <Link to="/cart" className="bag-link" aria-label={`Shopping bag, ${count} items`}>
            <span className="bag-label">Your bag</span>
            <FiShoppingBag />
            <span className="bag-count">{count}</span>
          </Link>
        </div>
      </header>
    </>
  )
}

function ProductCard({ product, index }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="product-card" style={{ '--card-index': index }}>
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={imageUrl(product.image, 700)}
          alt={product.name}
          style={{ objectPosition: product.imagePosition }}
          loading="lazy"
        />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="favorite-button" aria-label={`Save ${product.name} to favorites`}>
          <FiHeart />
        </button>
        <button className="quick-add" onClick={handleAdd}>
          {added ? <><FiCheck /> Added to bag</> : <><FiPlus /> Quick add</>}
        </button>
      </div>
      <div className="product-info">
        <div>
          <p className="product-name">{product.name}</p>
          <p className="product-color">{product.color}</p>
        </div>
        <span className="product-price">${product.price}</span>
      </div>
    </article>
  )
}

function ProductGrid({ title = 'Good things for cold days', showCategories = true, limit }) {
  const [selectedCategory, setSelectedCategory] = useState('All pieces')
  const visibleProducts = products
    .filter((product) => selectedCategory === 'All pieces' || product.category === selectedCategory)
    .slice(0, limit)

  return (
    <section className="shop-section" id="shop">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE COLD-WEATHER EDIT</p>
          <h2>{title}</h2>
        </div>
        <a className="text-link desktop-link" href="#shop">Shop all pieces <FiArrowRight /></a>
      </div>
      {showCategories && (
        <div className="category-row" aria-label="Filter products by category">
          {categories.map((category) => (
            <button
              className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
              key={category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
          <button className="sort-link">Sort: Featured <FiChevronDown /></button>
        </div>
      )}
      <div className="product-grid grid grid-cols-2 md:grid-cols-3">
        {visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
      </div>
      <a className="text-link mobile-shop-link" href="#shop">Shop all pieces <FiArrowRight /></a>
    </section>
  )
}

function HomePage() {
  return (
    <main>
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=2200&q=90"
          alt="Winter-ready layers in a quiet mountain landscape"
          className="hero-image"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> MADE FOR THE IN-BETWEEN</p>
          <h1>Winter,<br /><em>considered.</em></h1>
          <p className="hero-description">Warm layers. Thoughtful details.<br />Made to make the cold feel like your kind of weather.</p>
          <a className="button button-light" href="#shop">Find your layers <FiArrowRight /></a>
        </div>
        <div className="hero-note"><span>01 / 03</span><span>THE WINTER '26 COLLECTION</span><FiArrowDownRight /></div>
        <div className="hero-stamp">COLD<br />OUTSIDE<br /><i>GOOD</i><br />IN HERE</div>
      </section>
      <div className="benefit-strip flex items-center">
        <div><FiTruck /><span>Free shipping over $150</span></div>
        <div><FiShield /><span>Easy 30-day returns</span></div>
        <div><FiHeart /><span>Small batch, made to last</span></div>
      </div>
      <ProductGrid />
      <section className="story-section" id="our-story">
        <div className="story-image-wrap">
          <img src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1100&q=85" alt="Snow settling into a quiet evergreen forest" loading="lazy" />
          <span className="image-caption">A SLOWER KIND OF WINTER</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow">A NOTE FROM THE NORTH</p>
          <h2>Fewer things.<br /><em>Better winters.</em></h2>
          <p>We believe the best winter clothes are the ones you reach for every year. So we make small runs of considered pieces, in honest materials, for wherever the cold takes you.</p>
          <a className="text-link" href="#journal">A little more about us <FiArrowRight /></a>
          <span className="story-spark">✳</span>
        </div>
      </section>
      <section className="newsletter" id="journal">
        <div><p className="eyebrow">POSTCARDS FROM THE COLD</p><h2>A warmer inbox.</h2><p>New pieces, winter notes, and 10% off your first order.</p></div>
        <NewsletterForm />
      </section>
    </main>
  )
}

function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
      <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
      <input id="newsletter-email" type="email" placeholder="Your email address" required />
      <button aria-label="Subscribe" type="submit">{submitted ? <FiCheck /> : <FiArrowRight />}</button>
      <p className="newsletter-feedback" aria-live="polite">{submitted ? 'You’re on the list. See you in your inbox.' : 'Just the good stuff, promise.'}</p>
    </form>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand"><Link className="wordmark" to="/">northline<span>®</span></Link><p>For the long way home.<br />And all the cold days between.</p></div>
        <div className="footer-links"><div><p className="footer-label">GOOD TO KNOW</p><a href="#shop">Shipping & returns</a><a href="#shop">Care guide</a><a href="#shop">Get in touch</a></div><div><p className="footer-label">FIND US OUT THERE</p><a href="#journal"><FiInstagram /> Instagram</a><a href="#journal">Pinterest</a></div></div>
      </div>
      <div className="footer-bottom"><span>© 2026 NORTHLINE GOODS</span><span>MADE FOR COLDER DAYS <i>✳</i></span><span>TERMS & PRIVACY</span></div>
    </footer>
  )
}

function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart()
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12

  return (
    <main className="page-shell cart-page">
      <Link to="/" className="back-link"><FiArrowLeft /> Back to the good stuff</Link>
      <div className="cart-heading"><div><p className="eyebrow">YOUR LITTLE PILE OF COMFORT</p><h1>Your bag<span> ({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h1></div></div>
      {items.length === 0 ? (
        <div className="empty-cart"><span className="empty-spark">✳</span><h2>It's a little chilly in here.</h2><p>Your bag is waiting for something warm.</p><Link className="button button-dark" to="/">Find your layers <FiArrowRight /></Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={imageUrl(item.image, 360)} alt={item.name} />
                <div className="cart-item-details"><p className="product-name">{item.name}</p><p className="product-color">{item.color} · One size</p><button className="remove-link" onClick={() => removeItem(item.id)}><FiTrash2 /> Remove</button></div>
                <div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}><FiMinus /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}><FiPlus /></button></div>
                <span className="cart-item-price">${item.price * item.quantity}</span>
              </article>
            ))}
            <div className="shipping-note"><FiTruck /><span>{subtotal >= 150 ? 'You unlocked free shipping. Nice.' : `You're $${150 - subtotal} away from free shipping.`}</span></div>
          </div>
          <aside className="order-summary"><p className="eyebrow">THE NUMBERS</p><div className="summary-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div><div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div><div className="summary-total"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div><p className="tax-note">Taxes calculated at checkout.</p><Link className="button button-dark checkout-button" to="/checkout">Make it yours <FiArrowRight /></Link><div className="secure-note"><FiShield /> Secure, pretend checkout — for now.</div></aside>
        </div>
      )}
    </main>
  )
}

function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12

  if (items.length === 0 && !orderPlaced) {
    return <main className="page-shell empty-checkout"><p className="eyebrow">NOTHING TO CHECK OUT</p><h1>Your bag’s taking a breather.</h1><Link className="button button-dark" to="/">Back to the shop <FiArrowRight /></Link></main>
  }

  const placeOrder = (event) => {
    event.preventDefault()
    clearCart()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return <main className="page-shell confirmation"><div className="confirmation-icon"><FiCheck /></div><p className="eyebrow">THAT'S A WRAP</p><h1>You're all set.</h1><p>This is a demo checkout, so no payment was taken. In the real thing, your confirmation would be on its way.</p><Link className="button button-dark" to="/">Back to the good stuff <FiArrowRight /></Link></main>
  }

  return (
    <main className="page-shell checkout-page">
      <Link to="/cart" className="back-link"><FiArrowLeft /> Back to your bag</Link>
      <div className="checkout-title"><p className="eyebrow">ONE LAST THING</p><h1>Make it yours.</h1><p>A few details and these cold-weather favorites are on their way.</p></div>
      <form className="checkout-layout" onSubmit={placeOrder}>
        <div className="checkout-form">
          <section className="form-section"><div className="form-section-title"><span>01</span><h2>Where to find you</h2></div><div className="field-grid"><label>First name<input required autoComplete="given-name" placeholder="First name" /></label><label>Last name<input required autoComplete="family-name" placeholder="Last name" /></label><label className="field-full">Email address<input required type="email" autoComplete="email" placeholder="you@example.com" /></label><label className="field-full">Street address<input required autoComplete="street-address" placeholder="123 Snow Day Lane" /></label><label>City<input required autoComplete="address-level2" placeholder="City" /></label><label>Postal code<input required autoComplete="postal-code" placeholder="Postal code" /></label></div></section>
          <section className="form-section"><div className="form-section-title"><span>02</span><h2>How to pay</h2></div><p className="payment-disclaimer">Demo only — no payment details are collected or charged.</p><div className="payment-options"><label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}><input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /><span className="radio-dot" /><span>Credit or debit card</span><span className="payment-logos">VISA · MC · AMEX</span></label>{paymentMethod === 'card' && <div className="card-placeholder"><FiShield /><span>Secure card payment will be connected when your backend is ready.</span></div>}<label className={`payment-option ${paymentMethod === 'wallet' ? 'selected' : ''}`}><input type="radio" name="payment" value="wallet" checked={paymentMethod === 'wallet'} onChange={() => setPaymentMethod('wallet')} /><span className="radio-dot" /><span>Digital wallet</span><span className="payment-logos">PAYPAL</span></label></div></section>
        </div>
        <aside className="order-summary checkout-summary"><p className="eyebrow">YOUR WINTER KIT</p><div className="checkout-items">{items.map((item) => <div className="checkout-item" key={item.id}><img src={imageUrl(item.image, 180)} alt="" /><span>{item.name}<small>Qty {item.quantity}</small></span><b>${item.price * item.quantity}</b></div>)}</div><div className="summary-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div><div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div><div className="summary-total"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div><button className="button button-dark checkout-button" type="submit">Place demo order <FiArrowRight /></button><div className="secure-note"><FiShield /> No charge will be made.</div></aside>
      </form>
    </main>
  )
}

function NotFound() {
  return <main className="page-shell empty-checkout"><p className="eyebrow">A LITTLE OFF THE TRAIL</p><h1>We couldn't find that page.</h1><Link className="button button-dark" to="/">Back to Northline <FiArrowRight /></Link></main>
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}
