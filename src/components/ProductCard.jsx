import { useState } from 'react'
import { FiCheck, FiHeart, FiPlus } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../CartContext.jsx'
import { imageUrl } from '../products.js'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="group min-w-0 overflow-hidden rounded-xl bg-white text-[#191919] shadow-[0_3px_14px_rgba(0,0,0,.12)] transition-[box-shadow,transform] hover:-translate-y-[3px] hover:shadow-[0_8px_24px_rgba(0,0,0,.2)]">
      <div className="relative aspect-[.78] overflow-hidden bg-[#f5f4f1] max-[640px]:aspect-[.78]">
        <Link className="block h-full w-full" to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img
            className={`h-full w-full scale-[1.2] object-cover transition-transform duration-[550ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.23] ${product.imagePositionClass}`}
            src={imageUrl(product.image, 900)}
            alt={product.name}
            loading="lazy"
          />
        </Link>
        {product.stock > 0 && product.stock <= 5 && (
          <span className="absolute top-[11px] left-[11px] max-w-[calc(100%_-_60px)] rounded-[3px] bg-[#bd3434] px-2 py-1.5 text-[8px] font-bold tracking-[.04em] text-white uppercase max-[640px]:top-[9px] max-[640px]:left-[9px] max-[640px]:px-2 max-[640px]:py-1.5 max-[640px]:text-[7px]">Only {product.stock} left in stock!</span>
        )}
        <button className="absolute top-[10px] right-[10px] grid size-[31px] place-items-center rounded-full border-0 bg-white/95 text-[15px] text-[#282828] shadow-[0_1px_5px_rgba(0,0,0,.12)] hover:text-[#bd3434] max-[640px]:top-2 max-[640px]:right-2 max-[640px]:size-[30px] max-[640px]:text-[13px]" aria-label={`Save ${product.name} to favorites`}>
          <FiHeart />
        </button>
        <button onClick={handleAdd} className="absolute right-[10px] bottom-[10px] left-[10px] flex h-[37px] translate-y-[6px] items-center justify-center gap-2 rounded-[5px] border-0 bg-[rgba(25,25,25,.92)] text-[10px] text-white opacity-0 transition-[opacity,transform] group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 max-[640px]:right-[6px] max-[640px]:bottom-[6px] max-[640px]:left-[6px] max-[640px]:h-9 max-[640px]:translate-y-0 max-[640px]:text-[9px] max-[640px]:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
          {added ? <><FiCheck /> Added to bag</> : <><FiPlus /> Quick add</>}
        </button>
      </div>
      <div className="flex min-h-[52px] items-center justify-between gap-[10px] bg-white px-[14px] py-[11px] max-[640px]:min-h-12 max-[640px]:px-3 max-[640px]:py-[10px]">
        <h3 className="m-0 text-[13px] font-bold text-[#191919] max-[640px]:text-xs"><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <span className="shrink-0 text-sm font-bold text-[#bd3434] max-[640px]:text-[13px]">${product.price}</span>
      </div>
    </article>
  )
}
