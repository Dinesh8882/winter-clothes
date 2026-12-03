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

const inputClasses = 'h-[43px] border border-line bg-background px-3 text-[10px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent max-[640px]:px-[9px]'

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [deliveryError, setDeliveryError] = useState('')
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12

  if (items.length === 0 && !orderPlaced) {
    return (
      <main className="mx-auto flex min-h-[53vh] w-[min(1200px,calc(100%_-_88px))] flex-col items-start justify-center py-[52px] pb-[100px] max-[900px]:w-[calc(100%_-_52px)] max-[640px]:w-[calc(100%_-_36px)] max-[640px]:py-[34px] max-[640px]:pb-[70px]">
        <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">NOTHING TO CHECK OUT</p>
        <h1 className="mt-[10px] mb-[26px] font-serif text-[50px] leading-[1.05] font-medium tracking-[-.05em] max-[640px]:text-[42px]">Your bag is empty.</h1>
        <Link className="inline-flex min-h-[49px] items-center justify-center gap-5 bg-[#fff0c7] px-[22px] text-[11px] font-semibold text-[#25231f] hover:bg-[#D4B575]" to="/">Back to clothing <FiArrowRight /></Link>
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
      <main className="mx-auto flex min-h-[65vh] w-[min(1200px,calc(100%_-_88px))] flex-col items-center justify-center py-[52px] pb-[100px] text-center max-[900px]:w-[calc(100%_-_52px)] max-[640px]:min-h-[56vh] max-[640px]:w-[calc(100%_-_36px)] max-[640px]:py-[34px] max-[640px]:pb-[70px]">
        <div className="mb-[25px] grid size-[54px] place-items-center rounded-full bg-card text-[22px] text-accent"><FiCheck /></div>
        <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">ORDER COMPLETE</p>
        <h1 className="mt-[10px] mb-[13px] font-serif text-[50px] leading-[1.05] font-medium tracking-[-.05em] max-[640px]:text-[42px]">You're all set.</h1>
        <p className="mb-6 mt-0 max-w-[390px] text-[11px] leading-[1.8] text-muted">This is a demo checkout, so no payment was taken. In the real thing, your confirmation would be on its way.</p>
        <Link className="inline-flex min-h-[49px] items-center justify-center gap-5 bg-[#fff0c7] px-[22px] text-[11px] font-semibold text-[#25231f] hover:bg-[#D4B575]" to="/">Back to clothing <FiArrowRight /></Link>
      </main>
    )
  }

  return (
    <main className="mx-auto min-h-[60vh] w-[min(1200px,calc(100%_-_88px))] py-[52px] pb-[120px] max-[900px]:w-[calc(100%_-_52px)] max-[640px]:w-[calc(100%_-_36px)] max-[640px]:py-[34px] max-[640px]:pb-[75px]">
      <Link to="/cart" className="mb-[42px] inline-flex items-center gap-[9px] text-[10px] text-muted hover:text-ink max-[640px]:mb-[31px]"><FiArrowLeft /> Back to your bag</Link>
      <div className="mb-11 max-[640px]:mb-[29px]">
        <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">DELIVERY AREA</p>
        <h1 className="mt-[10px] mb-0 font-serif text-[50px] leading-[1.05] font-medium tracking-[-.05em] max-[640px]:text-[42px]">Delivery in Rohini only.</h1>
        <p className="mt-3 mb-0 text-[11px] text-muted">We’re currently unable to deliver outside Rohini. Enter your Rohini area or sector below.</p>
      </div>
      <form className="grid grid-cols-[minmax(0,1fr)_350px] items-start gap-[82px] max-[900px]:grid-cols-[minmax(0,1fr)_300px] max-[900px]:gap-9 max-[640px]:mt-0 max-[640px]:grid-cols-1 max-[640px]:gap-[30px]" onSubmit={placeOrder}>
        <div>
          <section className="mb-8 border-b border-line pb-[35px]">
            <div className="mb-[23px] flex items-baseline gap-[14px]">
              <span className="text-[9px] text-muted">01</span>
              <h2 className="m-0 font-serif text-2xl font-medium">Delivery details</h2>
            </div>
            <div className="grid grid-cols-2 gap-x-[13px] gap-y-[17px] max-[640px]:gap-x-[9px] max-[640px]:gap-y-[14px]">
              <label className="flex flex-col gap-[7px] text-[9px] text-ink">First name<input className={inputClasses} required autoComplete="given-name" placeholder="First name" /></label>
              <label className="flex flex-col gap-[7px] text-[9px] text-ink">Last name<input className={inputClasses} required autoComplete="family-name" placeholder="Last name" /></label>
              <label className="col-span-full flex flex-col gap-[7px] text-[9px] text-ink">Email address<input className={inputClasses} required type="email" autoComplete="email" placeholder="you@example.com" /></label>
              <label className="col-span-full flex flex-col gap-[7px] text-[9px] text-ink">Street address<input className={inputClasses} required autoComplete="street-address" placeholder="House number and street" /></label>
              <label className="flex flex-col gap-[7px] text-[9px] text-ink">City<input className={inputClasses} required autoComplete="address-level2" placeholder="City" /></label>
              <label className="flex flex-col gap-[7px] text-[9px] text-ink">Area / sector<input className={inputClasses} required name="deliveryArea" autoComplete="address-level3" placeholder="Rohini Sector 3" aria-describedby="delivery-area-note" /></label>
              <label className="col-span-full flex flex-col gap-[7px] text-[9px] text-ink">Postal code<input className={inputClasses} required autoComplete="postal-code" placeholder="Postal code" /></label>
            </div>
            <p id="delivery-area-note" className="mt-3 mb-0 text-[10px] text-muted">Delivery is available only within Rohini.</p>
            {deliveryError && <p className="mt-2 mb-0 text-[11px] font-semibold text-[#bd3434]" role="alert">{deliveryError}</p>}
          </section>
          <section className="mb-8 border-b border-line pb-[35px]">
            <div className="mb-[23px] flex items-baseline gap-[14px]">
              <span className="text-[9px] text-muted">02</span>
              <h2 className="m-0 font-serif text-[21px] font-medium min-[641px]:text-2xl">How to pay</h2>
            </div>
            <p className="-mt-3 mb-[18px] text-[9px] text-muted">Demo only — no payment details are collected or charged.</p>
            <div className="border border-line bg-background">
              <label className="flex min-h-[54px] cursor-pointer items-center gap-3 px-[13px] text-[10px] text-ink">
                <input className="absolute opacity-0" type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                <span className={`size-[14px] rounded-full border ${paymentMethod === 'card' ? 'border-[4px] border-accent' : 'border-muted'}`} />
                <span>Credit or debit card</span>
                <span className="ml-auto text-[8px] tracking-[.07em] text-accent">VISA · MC · AMEX</span>
              </label>
              {paymentMethod === 'card' && <div className="flex items-center gap-[9px] py-[14px] pr-4 pl-[39px] text-[9px] leading-[1.5] text-muted"><FiShield className="shrink-0 text-[13px]" /><span>Secure card payment will be connected when your backend is ready.</span></div>}
              <label className="flex min-h-[54px] cursor-pointer items-center gap-3 border-t border-line px-[13px] text-[10px] text-ink">
                <input className="absolute opacity-0" type="radio" name="payment" value="wallet" checked={paymentMethod === 'wallet'} onChange={() => setPaymentMethod('wallet')} />
                <span className={`size-[14px] rounded-full border ${paymentMethod === 'wallet' ? 'border-[4px] border-accent' : 'border-muted'}`} />
                <span>Digital wallet</span>
                <span className="ml-auto text-[8px] tracking-[.07em] text-accent">PAYPAL</span>
              </label>
            </div>
          </section>
        </div>
        <aside className="sticky top-5 bg-card p-[25px] max-[640px]:static max-[640px]:p-[21px]">
          <p className="mb-[18px] mt-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">YOUR ORDER</p>
          <div className="mb-4">
            {items.map((item) => (
              <div className="grid grid-cols-[47px_1fr_auto] items-center gap-[11px] pb-[13px]" key={item.id}>
                <img className="h-14 w-[47px] object-cover" src={imageUrl(item.image, 180)} alt="" />
                <span className="text-[9px]">{item.name}<small className="mt-[5px] block text-[8px] text-muted">Qty {item.quantity}</small></span>
                <b className="text-[9px] font-medium">${item.price * item.quantity}</b>
              </div>
            ))}
          </div>
          <div className="flex justify-between py-[10px] text-[10px] text-muted"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between py-[10px] text-[10px] text-muted"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
          <div className="mt-2 flex justify-between border-t border-line py-4 text-xs font-semibold text-ink"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
          <button className="flex min-h-[49px] w-full items-center justify-between bg-[#fff0c7] px-[22px] text-[11px] font-semibold text-[#25231f] hover:bg-[#D4B575]" type="submit">Place demo order <FiArrowRight /></button>
          <div className="mt-[15px] flex items-center justify-center gap-[7px] text-[9px] text-muted"><FiShield /> No charge will be made.</div>
        </aside>
      </form>
    </main>
  )
}
