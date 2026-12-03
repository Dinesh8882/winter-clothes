import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight, FiPlus } from 'react-icons/fi'
import { useCart } from '../CartContext.jsx'
import { imageUrl, storefrontProducts } from '../products.js'

export default function ProductDetailPage() {
  const { productId } = useParams()
  const product = storefrontProducts.find((item) => item.id === productId)
  const { addItem } = useCart()

  if (!product) {
    return (
      <main className="page-shell empty-checkout">
        <p className="eyebrow">PRODUCT NOT FOUND</p>
        <h1>This piece is unavailable.</h1>
        <Link className="button button-dark" to="/">Back to clothing <FiArrowRight /></Link>
      </main>
    )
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
