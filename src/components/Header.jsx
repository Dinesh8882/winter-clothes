import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiMenu, FiShoppingBag, FiX } from 'react-icons/fi'
import { useCart } from '../CartContext.jsx'
import BrandLogo from './BrandLogo.jsx'

export default function Header() {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div className="min-h-[34px] bg-ink px-5 py-2 text-center text-[10px] font-semibold tracking-[.08em] text-white uppercase max-[640px]:min-h-8 max-[640px]:text-[8px] max-[640px]:tracking-[.09em]">Delivery is available only in Rohini. We cannot deliver outside Rohini.</div>
      <header className="relative z-[5] h-[78px] border-b border-line bg-white max-[640px]:h-[66px]">
        <div className="mx-auto grid h-full w-[min(1320px,calc(100%_-_88px))] grid-cols-[1fr_auto_1fr] items-center max-[900px]:w-[calc(100%_-_52px)] max-[640px]:w-[calc(100%_-_36px)]">
          <button className="hidden max-[640px]:grid h-[34px] w-[30px] place-items-center border-0 bg-transparent text-[19px] text-ink" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
          <BrandLogo />
          <nav className={`flex items-center justify-self-center gap-[30px] text-xs text-ink transition-opacity [&_a:hover]:opacity-60 [&_a.active]:text-accent max-[640px]:absolute max-[640px]:inset-x-0 max-[640px]:top-[65px] max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-0 max-[640px]:bg-background max-[640px]:px-[22px] max-[640px]:pt-[7px] max-[640px]:pb-4 max-[640px]:shadow-[0_10px_18px_rgba(0,0,0,.4)] ${menuOpen ? 'max-[640px]:flex' : 'max-[640px]:hidden'}`} aria-label="Main navigation">
            <NavLink className="max-[640px]:border-b max-[640px]:border-line max-[640px]:py-[13px]" to="/" end onClick={() => setMenuOpen(false)}>Shop</NavLink>
            <NavLink className="max-[640px]:border-b max-[640px]:border-line max-[640px]:py-[13px]" to="/limited-left" onClick={() => setMenuOpen(false)}>Limited left</NavLink>
            <NavLink className="max-[640px]:border-b max-[640px]:border-line max-[640px]:py-[13px]" to="/categories" onClick={() => setMenuOpen(false)}>Categories</NavLink>
          </nav>
          <Link to="/cart" className="flex items-center justify-self-end gap-[9px] text-xs text-ink transition-opacity hover:opacity-60 max-[640px]:gap-[5px]" aria-label={`Shopping bag, ${count} items`}>
            <span className="max-[640px]:hidden">Your bag</span>
            <FiShoppingBag className="text-[18px] [stroke-width:1.5]" />
            <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-surface text-[10px] text-ink">{count}</span>
          </Link>
        </div>
      </header>
    </>
  )
}
