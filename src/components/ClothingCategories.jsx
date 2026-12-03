import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { clothingCategories } from '../categories.js'

export default function ClothingCategories() {
  return (
    <section id="categories" className="mx-auto my-[60px] w-[min(1320px,calc(100%_-_88px))] max-[900px]:my-[78px] max-[900px]:w-[calc(100%_-_52px)] max-[640px]:my-[67px] max-[640px]:w-[calc(100%_-_36px)]" aria-labelledby="clothing-categories-title">
      <div className="flex items-end justify-between">
        <div>
          <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">SHOP BY STYLE</p>
          <h2 id="clothing-categories-title" className="mt-[10px] mb-0 font-serif text-[41px] leading-[1.1] font-medium tracking-[-.04em] max-[640px]:max-w-[265px] max-[640px]:text-[33px]">Clothing Categories</h2>
        </div>
      </div>
      <div className="mx-auto mt-[25px] grid max-w-[920px] grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 max-[640px]:mt-[23px] max-[640px]:grid-cols-1 max-[640px]:gap-3">
        {clothingCategories.map((category) => (
          <Link
            className="group relative aspect-[.9] overflow-hidden rounded-[10px] bg-[#f5f4f1] shadow-[0_3px_14px_rgba(0,0,0,.12)] max-[900px]:aspect-[.9]"
            to={`/?category=${encodeURIComponent(category.name)}#shop`}
            key={category.id}
          >
            <img
              src={category.image}
              alt={category.name}
              className={`h-full w-full scale-[1.2] object-cover transition-transform duration-[450ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.23] ${category.imagePositionClass}`}
              loading="lazy"
            />
            <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between gap-4 bg-white/95 px-[14px] py-[11px] text-[#191919] max-[640px]:px-3 max-[640px]:py-[10px]">
              <h3 className="m-0 max-w-[75%] text-[13px] leading-[1.3] font-bold max-[640px]:text-xs">{category.name}</h3>
              <span className="inline-flex shrink-0 items-center gap-[7px] border-b border-[#bd3434] pb-[3px] text-[9px] text-[#333]">Explore <FiArrowRight /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
