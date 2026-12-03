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
    <section className="mx-auto mt-[60px] mb-[84px] w-[min(1320px,calc(100%_-_88px))] max-[900px]:mt-[78px] max-[900px]:mb-[85px] max-[900px]:w-[calc(100%_-_52px)] max-[640px]:mt-[67px] max-[640px]:mb-[70px] max-[640px]:w-[calc(100%_-_36px)]" id="shop">
      <div className="flex items-end justify-between">
        <div>
          <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">CLOTHING</p>
          <h2 className="mt-[10px] mb-0 font-serif text-[41px] leading-[1.1] font-medium tracking-[-.04em] max-[640px]:max-w-[265px] max-[640px]:text-[33px]">{pageTitle}</h2>
        </div>
        <a className="inline-flex items-center gap-3 border-b border-accent pb-[5px] text-[10px] transition-[gap] hover:gap-[17px] max-[640px]:hidden" href="#shop">Shop all pieces <FiArrowRight /></a>
      </div>
      <div className="mx-auto mt-7 grid w-[min(920px,100%)] grid-cols-2 gap-5 max-[900px]:gap-[18px] max-[640px]:mt-[22px] max-[640px]:w-full max-[640px]:grid-cols-1 max-[640px]:gap-4">
        {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}
