import { useState } from 'react'
import { FiCheck, FiHeart, FiPlus } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../CartContext.jsx'
import { imageUrl } from '../products.js'

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="product-card" style={{ '--card-index': index }}>
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img
            className="product-image"
            src={imageUrl(product.image, 900)}
            alt={product.name}
            style={{ objectPosition: product.imagePosition }}
            loading="lazy"
          />
        </Link>
        {product.stock > 0 && product.stock <= 5 && (
          <span className="product-badge">Only {product.stock} left in stock!</span>
        )}
        <button className="favorite-button" aria-label={`Save ${product.name} to favorites`}>
          <FiHeart />
        </button>
        <button className="quick-add" onClick={handleAdd}>
          {added ? <><FiCheck /> Added to bag</> : <><FiPlus /> Quick add</>}
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-name"><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <span className="product-price">${product.price}</span>
      </div>
    </article>
  )
}
