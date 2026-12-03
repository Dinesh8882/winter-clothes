import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiShield
} from 'react-icons/fi'
import { useCart } from '../CartContext.jsx'
import { imageUrl } from '../products.js'

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [deliveryError, setDeliveryError] = useState('')
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12

  if (items.length === 0 && !orderPlaced) {
    return (
      <main className="page-shell empty-checkout">
        <p className="eyebrow">NOTHING TO CHECK OUT</p>
        <h1>Your bag is empty.</h1>
        <Link className="button button-dark" to="/">Back to clothing <FiArrowRight /></Link>
      </main>
    )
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
    return (
      <main className="page-shell confirmation">
        <div className="confirmation-icon"><FiCheck /></div>
        <p className="eyebrow">ORDER COMPLETE</p>
        <h1>You're all set.</h1>
        <p>This is a demo checkout, so no payment was taken. In the real thing, your confirmation would be on its way.</p>
        <Link className="button button-dark" to="/">Back to clothing <FiArrowRight /></Link>
      </main>
    )
  }

  return (
    <main className="page-shell checkout-page">
      <Link to="/cart" className="back-link"><FiArrowLeft /> Back to your bag</Link>
      <div className="checkout-title">
        <p className="eyebrow">DELIVERY AREA</p>
        <h1>Delivery in Rohini only.</h1>
        <p>We’re currently unable to deliver outside Rohini. Enter your Rohini area or sector below.</p>
      </div>
      <form className="checkout-layout" onSubmit={placeOrder}>
        <div className="checkout-form">
          <section className="form-section">
            <div className="form-section-title"><span>01</span><h2>Delivery details</h2></div>
            <div className="field-grid">
              <label>First name<input required autoComplete="given-name" placeholder="First name" /></label>
              <label>Last name<input required autoComplete="family-name" placeholder="Last name" /></label>
              <label className="field-full">Email address<input required type="email" autoComplete="email" placeholder="you@example.com" /></label>
              <label className="field-full">Street address<input required autoComplete="street-address" placeholder="House number and street" /></label>
              <label>City<input required autoComplete="address-level2" placeholder="City" /></label>
              <label>Area / sector<input required name="deliveryArea" autoComplete="address-level3" placeholder="Rohini Sector 3" aria-describedby="delivery-area-note" /></label>
              <label className="field-full">Postal code<input required autoComplete="postal-code" placeholder="Postal code" /></label>
            </div>
            <p id="delivery-area-note" className="delivery-area-note">Delivery is available only within Rohini.</p>
            {deliveryError && <p className="delivery-error" role="alert">{deliveryError}</p>}
          </section>
          <section className="form-section">
            <div className="form-section-title"><span>02</span><h2>How to pay</h2></div>
            <p className="payment-disclaimer">Demo only — no payment details are collected or charged.</p>
            <div className="payment-options">
              <label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                <span className="radio-dot" />
                <span>Credit or debit card</span>
                <span className="payment-logos">VISA · MC · AMEX</span>
              </label>
              {paymentMethod === 'card' && <div className="card-placeholder"><FiShield /><span>Secure card payment will be connected when your backend is ready.</span></div>}
              <label className={`payment-option ${paymentMethod === 'wallet' ? 'selected' : ''}`}>
                <input type="radio" name="payment" value="wallet" checked={paymentMethod === 'wallet'} onChange={() => setPaymentMethod('wallet')} />
                <span className="radio-dot" />
                <span>Digital wallet</span>
                <span className="payment-logos">PAYPAL</span>
              </label>
            </div>
          </section>
        </div>
        <aside className="order-summary checkout-summary">
          <p className="eyebrow">YOUR ORDER</p>
          <div className="checkout-items">
            {items.map((item) => (
              <div className="checkout-item" key={item.id}>
                <img src={imageUrl(item.image, 180)} alt="" />
                <span>{item.name}<small>Qty {item.quantity}</small></span>
                <b>${item.price * item.quantity}</b>
              </div>
            ))}
          </div>
          <div className="summary-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
          <div className="summary-total"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
          <button className="button button-dark checkout-button" type="submit">Place demo order <FiArrowRight /></button>
          <div className="secure-note"><FiShield /> No charge will be made.</div>
        </aside>
      </form>
    </main>
  )
}
