import { useSearchParams } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { storefrontProducts } from '../products.js'
import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ title = 'Shop Clothing' }) {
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
