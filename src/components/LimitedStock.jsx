import { FiArrowRight } from 'react-icons/fi'
import { storefrontProducts } from '../products.js'
import ProductCard from './ProductCard.jsx'

export default function LimitedStock() {
  const limitedProducts = storefrontProducts.filter((product) => product.stock > 0 && product.stock <= 5)

  if (limitedProducts.length === 0) return null

  return (
    <section id="limited-left" className="mx-auto my-[60px] w-[min(1320px,calc(100%_-_88px))] max-[900px]:my-[78px] max-[900px]:w-[calc(100%_-_52px)] max-[640px]:my-[67px] max-[640px]:w-[calc(100%_-_36px)]" aria-labelledby="limited-stock-title">
      <div className="flex items-end justify-between">
        <div>
          <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">GOING FAST</p>
          <h2 id="limited-stock-title" className="mt-[10px] mb-0 font-serif text-[41px] leading-[1.1] font-medium tracking-[-.04em] max-[640px]:max-w-[265px] max-[640px]:text-[33px]">Limited Left</h2>
        </div>
        <a className="inline-flex items-center gap-3 border-b border-accent pb-[5px] text-[10px] transition-[gap] hover:gap-[17px] max-[640px]:hidden" href="/#shop">View all pieces <FiArrowRight /></a>
      </div>
      <div className="mx-auto mt-7 grid w-[min(920px,100%)] grid-cols-2 gap-5 max-[900px]:gap-[18px] max-[640px]:mt-[22px] max-[640px]:w-full max-[640px]:grid-cols-1 max-[640px]:gap-4">
        {limitedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
