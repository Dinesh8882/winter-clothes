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
      <main className="mx-auto flex min-h-[53vh] w-[min(1200px,calc(100%_-_88px))] flex-col items-start justify-center py-[52px] pb-[100px] max-[900px]:w-[calc(100%_-_52px)] max-[640px]:w-[calc(100%_-_36px)] max-[640px]:py-[34px] max-[640px]:pb-[70px]">
        <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">PRODUCT NOT FOUND</p>
        <h1 className="mt-[10px] mb-[26px] font-serif text-[50px] leading-[1.05] font-medium tracking-[-.05em] max-[640px]:text-[42px]">This piece is unavailable.</h1>
        <Link className="inline-flex min-h-[49px] items-center justify-center gap-5 bg-[#fff0c7] px-[22px] text-[11px] font-semibold text-[#25231f] hover:bg-[#D4B575]" to="/">Back to clothing <FiArrowRight /></Link>
      </main>
    )
  }

  return (
    <main className="mx-auto mt-12 mb-[90px] w-[min(1100px,calc(100%_-_88px))] max-[900px]:mt-12 max-[900px]:w-[calc(100%_-_52px)] max-[640px]:mt-7 max-[640px]:w-[calc(100%_-_36px)]">
      <Link className="mb-7 inline-flex items-center gap-[9px] text-[10px] text-muted hover:text-ink max-[640px]:mb-[31px]" to="/"><FiArrowLeft /> Back to clothing</Link>
      <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(320px,.75fr)] items-start gap-[clamp(35px,7vw,80px)] max-[900px]:grid-cols-[minmax(0,1fr)_300px] max-[900px]:gap-7 max-[640px]:grid-cols-1 max-[640px]:gap-[18px]">
        <div className="relative min-h-[620px] overflow-hidden rounded-xl bg-surface max-[900px]:h-[520px] max-[900px]:min-h-[520px] max-[640px]:h-[430px] max-[640px]:min-h-[430px]">
          <img className={`h-[620px] w-full object-cover max-[900px]:h-[520px] max-[640px]:h-[430px] ${product.imagePositionClass}`} src={imageUrl(product.image, 1200)} alt={product.name} />
          {product.stock > 0 && product.stock <= 5 && <span className="absolute top-[11px] left-[11px] max-w-[calc(100%_-_60px)] rounded-[3px] bg-[#bd3434] px-2 py-1.5 text-[8px] font-bold tracking-[.04em] text-white uppercase">Only {product.stock} left</span>}
        </div>
        <div className="pt-6 max-[640px]:pt-2">
          <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">{product.category}</p>
          <h1 className="mt-3 mb-[10px] font-serif text-[clamp(40px,5vw,68px)] leading-[1.02] font-medium tracking-[-.045em] max-[640px]:text-[42px]">{product.name}</h1>
          <p className="mb-6 mt-0 text-[18px] font-bold text-accent">${product.price}</p>
          <p className="mb-7 mt-0 text-sm leading-[1.8] text-muted">{product.description}</p>
          <dl className="mb-[30px] mt-0 border-t border-line">
            <div className="grid grid-cols-[110px_1fr] border-b border-line py-[13px] text-xs"><dt className="text-muted">Color</dt><dd className="m-0">{product.color}</dd></div>
            <div className="grid grid-cols-[110px_1fr] border-b border-line py-[13px] text-xs"><dt className="text-muted">Material</dt><dd className="m-0">{product.material}</dd></div>
            <div className="grid grid-cols-[110px_1fr] border-b border-line py-[13px] text-xs"><dt className="text-muted">Fit</dt><dd className="m-0">{product.fit}</dd></div>
            <div className="grid grid-cols-[110px_1fr] border-b border-line py-[13px] text-xs"><dt className="text-muted">Sleeve</dt><dd className="m-0">{product.sleeve}</dd></div>
          </dl>
          <button className="flex min-h-[49px] w-full items-center justify-between bg-ink px-[22px] text-[11px] font-semibold text-white hover:bg-[#D4B575] hover:text-ink" onClick={() => addItem(product)}>Add to bag <FiPlus /></button>
          <p className="mt-3 mb-0 text-center text-[11px] text-muted">{product.stockLabel}</p>
        </div>
      </div>
    </main>
  )
}
