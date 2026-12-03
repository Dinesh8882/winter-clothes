import BrandLogo from './BrandLogo.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <BrandLogo />
          <p>Everyday clothing, delivered in Rohini.</p>
        </div>
        <p className="footer-delivery">Delivery is available only in Rohini.</p>
      </div>
      <div className="footer-bottom"><span>© 2026 NORTHLINE GOODS</span><span>ROHINI DELIVERY ONLY</span></div>
    </footer>
  )
}
