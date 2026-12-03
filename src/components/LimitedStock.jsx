import { FiArrowRight } from 'react-icons/fi'
import { storefrontProducts } from '../products.js'
import ProductCard from './ProductCard.jsx'

export default function LimitedStock() {
  const limitedProducts = storefrontProducts.filter((product) => product.stock > 0 && product.stock <= 5)

  if (limitedProducts.length === 0) return null

  return (
    <section id="limited-left" className="limited-stock" aria-labelledby="limited-stock-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">GOING FAST</p>
          <h2 id="limited-stock-title">Limited Left</h2>
        </div>
        <a className="text-link desktop-link" href="/#shop">View all pieces <FiArrowRight /></a>
      </div>
      <div className="product-grid">
        {limitedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
