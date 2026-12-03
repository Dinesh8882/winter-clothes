import { useState } from 'react'
import { Link, NavLink, Route, Routes, useParams, useSearchParams } from 'react-router-dom'

import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiMenu,
  FiMinus,
  FiPlus,
  FiShield,
  FiShoppingBag,
  FiTrash2,
  FiTruck,
  FiX
} from 'react-icons/fi'
import { useCart } from './CartContext.jsx'
import { imageUrl, storefrontProducts } from './products.js'
import ClothingCategories from './components/ClothingCategories.jsx'
import LimitedStock from './components/LimitedStock.jsx'
import ProductCard from './components/ProductCard.jsx'

function Header() {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>

      <div className="announcement text-center">Delivery is available only in Rohini. We cannot deliver outside Rohini.</div>
      <header className="site-header">
        <div className="header-inner">
          <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
          <Link className="wordmark" to="/" aria-label="Northline home">northline<span>®</span></Link>
          <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            <NavLink to="/" end onClick={() => setMenuOpen(false)}>Shop</NavLink>
            <NavLink to="/limited-left" onClick={() => setMenuOpen(false)}>Limited left</NavLink>
            <NavLink to="/categories" onClick={() => setMenuOpen(false)}>Categories</NavLink>
          </nav>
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

function ProductGrid({ title = 'Shop Clothing' }) {
  const [searchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category')
  const visibleProducts = categoryFromUrl
    ? storefrontProducts.filter((product) => product.category === categoryFromUrl)
    : storefrontProducts
  const pageTitle = categoryFromUrl || title

  return (
    <section className="shop-section" id="shop">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CLOTHING</p>
          <h2>{pageTitle}</h2>
        </div>
        <a className="text-link desktop-link" href="#shop">Shop all pieces <FiArrowRight /></a>
      </div>
      <div className="product-grid">
        {visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
      </div>
    </section>
  )
}

function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={imageUrl('photo-1483985988355-763728e1935b', 1800)}
          alt="Winter clothing collection in a warm fashion setting"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> NEW SEASON / 2026</p>
          <h1 id="hero-title">Winter,<br /><em>made wearable.</em></h1>
          <p className="hero-description">Layered comfort. Clean silhouettes.<br />Cold-weather clothing for every day in Rohini.</p>
          <a className="button button-light" href="#shop">Shop the collection <FiArrowRight /></a>
        </div>
        <div className="hero-stamp">
          CURATED FOR<br /><i>NORTHLINE</i><br />WINTER 26
        </div>
        <div className="hero-note">
          <span>01</span>
          <span>THE WINTER EDIT</span>
          <FiArrowRight />
        </div>
      </section>
      <div className="benefit-strip" aria-label="Store benefits">
        <div><FiTruck /><span>Rohini delivery only</span></div>
        <div><FiShield /><span>Secure demo checkout</span></div>
        <div><span>Free delivery over $150</span></div>
      </div>
    </>
  )
}

function HomePage() {
  return (
    <main className="store-home">
      <Hero />
      <ProductGrid />
    </main>
  )
}

function LimitedStockPage() {
  return (
    <main className="store-home">
      <LimitedStock />
    </main>
  )
}

function CategoriesPage() {
  return (
    <main className="store-home">
      <ClothingCategories />
    </main>
  )
}

function ProductDetailPage() {
  const { productId } = useParams()
  const product = storefrontProducts.find((item) => item.id === productId)
  const { addItem } = useCart()

  if (!product) {
    return <main className="page-shell empty-checkout"><p className="eyebrow">PRODUCT NOT FOUND</p><h1>This piece is unavailable.</h1><Link className="button button-dark" to="/">Back to clothing <FiArrowRight /></Link></main>
  }

  return (
    <main className="product-detail-page">
      <Link className="back-link" to="/"><FiArrowLeft /> Back to clothing</Link>
      <div className="product-detail-layout">
        <div className="product-detail-image-wrap">
          <img src={imageUrl(product.image, 1200)} alt={product.name} style={{ objectPosition: product.imagePosition }} />
          {product.stock > 0 && product.stock <= 5 && <span className="product-badge">Only {product.stock} left</span>}
        </div>
        <div className="product-detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-price">${product.price}</p>
          <p className="detail-description">{product.description}</p>
          <dl className="detail-specs">
            <div><dt>Color</dt><dd>{product.color}</dd></div>
            <div><dt>Material</dt><dd>{product.material}</dd></div>
            <div><dt>Fit</dt><dd>{product.fit}</dd></div>
            <div><dt>Sleeve</dt><dd>{product.sleeve}</dd></div>
          </dl>
          <button className="button button-dark detail-add" onClick={() => addItem(product)}>Add to bag <FiPlus /></button>
          <p className="detail-stock">{product.stockLabel}</p>
        </div>
      </div>
    </main>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link className="wordmark" to="/">northline<span>®</span></Link>
          <p>Everyday clothing, delivered in Rohini.</p>
        </div>
        <p className="footer-delivery">Delivery is available only in Rohini.</p>
      </div>
      <div className="footer-bottom"><span>© 2026 NORTHLINE GOODS</span><span>ROHINI DELIVERY ONLY</span></div>
    </footer>
  )
}

function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart()
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12

  return (
    <main className="page-shell cart-page">
      <Link to="/" className="back-link"><FiArrowLeft /> Back to clothing</Link>
      <div className="cart-heading"><div><p className="eyebrow">YOUR ORDER</p><h1>Your bag<span> ({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h1></div></div>
      {items.length === 0 ? (
        <div className="empty-cart"><span className="empty-spark">✳</span><h2>Your bag is empty.</h2><p>Explore the clothing collection to find something you like.</p><Link className="button button-dark" to="/">Shop clothing <FiArrowRight /></Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={imageUrl(item.image, 360)} alt={item.name} />
                <div className="cart-item-details"><p className="product-name">{item.name}</p><p className="product-color">{item.color}</p><button className="remove-link" onClick={() => removeItem(item.id)}><FiTrash2 /> Remove</button></div>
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
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [deliveryError, setDeliveryError] = useState('')
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12

  if (items.length === 0 && !orderPlaced) {
    return <main className="page-shell empty-checkout"><p className="eyebrow">NOTHING TO CHECK OUT</p><h1>Your bag is empty.</h1><Link className="button button-dark" to="/">Back to clothing <FiArrowRight /></Link></main>
  }

  const placeOrder = (event) => {
    event.preventDefault()
    const deliveryArea = String(new FormData(event.currentTarget).get('deliveryArea') || '').trim()
    if (!deliveryArea.toLowerCase().includes('rohini')) {
      setDeliveryError('We can only deliver within Rohini. Please enter a Rohini area or sector.')
      return
    }

    setDeliveryError('')
    clearCart()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return <main className="page-shell confirmation"><div className="confirmation-icon"><FiCheck /></div><p className="eyebrow">ORDER COMPLETE</p><h1>You're all set.</h1><p>This is a demo checkout, so no payment was taken. In the real thing, your confirmation would be on its way.</p><Link className="button button-dark" to="/">Back to clothing <FiArrowRight /></Link></main>
  }

  return (
    <main className="page-shell checkout-page">
      <Link to="/cart" className="back-link"><FiArrowLeft /> Back to your bag</Link>
      <div className="checkout-title"><p className="eyebrow">DELIVERY AREA</p><h1>Delivery in Rohini only.</h1><p>We’re currently unable to deliver outside Rohini. Enter your Rohini area or sector below.</p></div>
      <form className="checkout-layout" onSubmit={placeOrder}>
        <div className="checkout-form">
          <section className="form-section"><div className="form-section-title"><span>01</span><h2>Delivery details</h2></div><div className="field-grid"><label>First name<input required autoComplete="given-name" placeholder="First name" /></label><label>Last name<input required autoComplete="family-name" placeholder="Last name" /></label><label className="field-full">Email address<input required type="email" autoComplete="email" placeholder="you@example.com" /></label><label className="field-full">Street address<input required autoComplete="street-address" placeholder="House number and street" /></label><label>City<input required autoComplete="address-level2" placeholder="City" /></label><label>Area / sector<input required name="deliveryArea" autoComplete="address-level3" placeholder="Rohini Sector 3" aria-describedby="delivery-area-note" /></label><label className="field-full">Postal code<input required autoComplete="postal-code" placeholder="Postal code" /></label></div><p id="delivery-area-note" className="delivery-area-note">Delivery is available only within Rohini.</p>{deliveryError && <p className="delivery-error" role="alert">{deliveryError}</p>}</section>
          <section className="form-section"><div className="form-section-title"><span>02</span><h2>How to pay</h2></div><p className="payment-disclaimer">Demo only — no payment details are collected or charged.</p><div className="payment-options"><label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}><input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /><span className="radio-dot" /><span>Credit or debit card</span><span className="payment-logos">VISA · MC · AMEX</span></label>{paymentMethod === 'card' && <div className="card-placeholder"><FiShield /><span>Secure card payment will be connected when your backend is ready.</span></div>}<label className={`payment-option ${paymentMethod === 'wallet' ? 'selected' : ''}`}><input type="radio" name="payment" value="wallet" checked={paymentMethod === 'wallet'} onChange={() => setPaymentMethod('wallet')} /><span className="radio-dot" /><span>Digital wallet</span><span className="payment-logos">PAYPAL</span></label></div></section>
        </div>
        <aside className="order-summary checkout-summary"><p className="eyebrow">YOUR ORDER</p><div className="checkout-items">{items.map((item) => <div className="checkout-item" key={item.id}><img src={imageUrl(item.image, 180)} alt="" /><span>{item.name}<small>Qty {item.quantity}</small></span><b>${item.price * item.quantity}</b></div>)}</div><div className="summary-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div><div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div><div className="summary-total"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div><button className="button button-dark checkout-button" type="submit">Place demo order <FiArrowRight /></button><div className="secure-note"><FiShield /> No charge will be made.</div></aside>
      </form>
    </main>
  )
}

function NotFound() {
  return <main className="page-shell empty-checkout"><p className="eyebrow">PAGE NOT FOUND</p><h1>We couldn't find that page.</h1><Link className="button button-dark" to="/">Back to clothing <FiArrowRight /></Link></main>
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/limited-left" element={<LimitedStockPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/product/:productId" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}
