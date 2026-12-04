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
    <main className="mx-auto min-h-[60vh] w-[min(1200px,calc(100%_-_88px))] py-[52px] pb-[100px] max-[900px]:w-[calc(100%_-_52px)] max-[640px]:w-[calc(100%_-_36px)] max-[640px]:py-[34px] max-[640px]:pb-[70px]">
      <Link to="/" className="mb-[42px] inline-flex items-center gap-[9px] text-[10px] text-muted hover:text-ink max-[640px]:mb-[31px]"><FiArrowLeft /> Back to clothing</Link>
      <div>
        <div>
          <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">YOUR ORDER</p>
          <h1 className="mt-[10px] mb-0 font-serif text-[50px] leading-[1.05] font-medium tracking-[-.05em] max-[640px]:text-[42px]">Your bag<span className="font-sans text-[21px] font-normal tracking-normal text-muted"> ({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h1>
        </div>
      </div>
      {items.length === 0 ? (
        <div className="flex min-h-[340px] flex-col items-center justify-center pb-[35px] text-center">
          <span className="text-[34px] text-accent">✳</span>
          <h2 className="mt-[19px] mb-2 font-serif text-[30px] font-medium">Your bag is empty.</h2>
          <p className="mb-[23px] mt-0 text-[11px] text-muted">Explore the clothing collection to find something you like.</p>
          <Link className="inline-flex min-h-[49px] items-center justify-center gap-5 bg-[#fff0c7] px-[22px] text-[11px] font-semibold text-[#25231f] hover:bg-[#D4B575]" to="/">Shop clothing <FiArrowRight /></Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)_335px] items-start gap-[70px] max-[900px]:grid-cols-[minmax(0,1fr)_290px] max-[900px]:gap-[35px] max-[640px]:mt-[27px] max-[640px]:grid-cols-1 max-[640px]:gap-[30px]">
          <div>
            {items.map((item) => (
              <article className="grid grid-cols-[105px_1fr_auto_70px] items-center gap-[19px] border-b border-line py-[18px] max-[900px]:grid-cols-[82px_1fr_auto_48px] max-[900px]:gap-3 max-[640px]:grid-cols-[72px_1fr_auto] max-[640px]:gap-[11px] max-[640px]:py-[14px]" key={item.id}>
                <img className="h-[124px] w-[105px] bg-card object-cover max-[900px]:h-[102px] max-[900px]:w-[82px] max-[640px]:row-span-2 max-[640px]:h-[88px] max-[640px]:w-[72px]" src={imageUrl(item.image, 360)} alt={item.name} />
                <div className="max-[640px]:self-end">
                  <p className="m-0 text-xs font-medium text-ink max-[640px]:text-[10px]">{item.name}</p>
                  <p className="mt-[7px] mb-0 text-[9px] text-muted">{item.color}</p>
                  <button className="mt-5 inline-flex items-center gap-[5px] border-0 bg-transparent p-0 text-[9px] text-muted hover:text-accent max-[640px]:mt-3" onClick={() => removeItem(item.id)}><FiTrash2 /> Remove</button>
                </div>
                <div className="flex h-[30px] items-center gap-[11px] border border-line px-[7px] text-[10px] max-[640px]:col-start-2 max-[640px]:row-start-2 max-[640px]:mt-[9px] max-[640px]:justify-self-start">
                  <button className="grid place-items-center border-0 bg-transparent p-[3px] text-[11px] text-ink" aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}><FiMinus /></button>
                  <span>{item.quantity}</span>
                  <button className="grid place-items-center border-0 bg-transparent p-[3px] text-[11px] text-ink" aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}><FiPlus /></button>
                </div>
                <span className="justify-self-end text-[11px] max-[640px]:col-start-3 max-[640px]:row-start-1 max-[640px]:self-start">${item.price * item.quantity}</span>
              </article>
            ))}
            <div className="mt-[21px] flex items-center gap-[9px] text-[10px] text-accent">
              <FiTruck /><span>{subtotal >= 150 ? 'You unlocked free shipping. Nice.' : `You're $${150 - subtotal} away from free shipping.`}</span>
            </div>
          </div>
          <aside className="bg-card p-[25px] max-[640px]:order-first max-[640px]:p-[21px]">
            <p className="mb-[18px] mt-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">THE NUMBERS</p>
            <div className="flex justify-between py-[10px] text-[10px] text-muted"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between py-[10px] text-[10px] text-muted"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="mt-2 flex justify-between border-t border-line py-4 text-xs font-semibold text-ink"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
            <p className="mb-[18px] mt-0 text-[9px] text-muted">Taxes calculated at checkout.</p>
            <Link className="flex min-h-[49px] w-full items-center justify-between bg-[#fff0c7] px-[22px] text-[11px] font-semibold text-[#25231f] hover:bg-[#D4B575]" to="/checkout">Make it yours <FiArrowRight /></Link>
            <div className="mt-[15px] flex items-center justify-center gap-[7px] text-[9px] text-muted"><FiShield /> Secure, pretend checkout — for now.</div>
          </aside>
        </div>
      )}
    </main>
  )
}
