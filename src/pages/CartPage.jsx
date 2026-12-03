import { Link } from 'react-router-dom'
import {
  FiArrowLeft,
  FiArrowRight,
  FiMinus,
  FiPlus,
  FiShield,
  FiTrash2,
  FiTruck
} from 'react-icons/fi'
import { useCart } from '../CartContext.jsx'
import { imageUrl } from '../products.js'

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart()
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12

  return (
    <main className="page-shell cart-page">
      <Link to="/" className="back-link"><FiArrowLeft /> Back to clothing</Link>
      <div className="cart-heading">
        <div>
          <p className="eyebrow">YOUR ORDER</p>
          <h1>Your bag<span> ({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h1>
        </div>
      </div>
      {items.length === 0 ? (
        <div className="empty-cart">
          <span className="empty-spark">✳</span>
          <h2>Your bag is empty.</h2>
          <p>Explore the clothing collection to find something you like.</p>
          <Link className="button button-dark" to="/">Shop clothing <FiArrowRight /></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={imageUrl(item.image, 360)} alt={item.name} />
                <div className="cart-item-details">
                  <p className="product-name">{item.name}</p>
                  <p className="product-color">{item.color}</p>
                  <button className="remove-link" onClick={() => removeItem(item.id)}><FiTrash2 /> Remove</button>
                </div>
                <div className="quantity-control">
                  <button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}><FiMinus /></button>
                  <span>{item.quantity}</span>
                  <button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}><FiPlus /></button>
                </div>
                <span className="cart-item-price">${item.price * item.quantity}</span>
              </article>
            ))}
            <div className="shipping-note">
              <FiTruck />
              <span>{subtotal >= 150 ? 'You unlocked free shipping. Nice.' : `You're $${150 - subtotal} away from free shipping.`}</span>
            </div>
          </div>
          <aside className="order-summary">
            <p className="eyebrow">THE NUMBERS</p>
            <div className="summary-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="summary-total"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
            <p className="tax-note">Taxes calculated at checkout.</p>
            <Link className="button button-dark checkout-button" to="/checkout">Make it yours <FiArrowRight /></Link>
            <div className="secure-note"><FiShield /> Secure, pretend checkout — for now.</div>
          </aside>
        </div>
      )}
    </main>
  )
}
