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
      <div className="announcement text-center">Delivery is available only in Rohini. We cannot deliver outside Rohini.</div>
      <header className="site-header">
        <div className="header-inner">
          <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
          <BrandLogo />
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
