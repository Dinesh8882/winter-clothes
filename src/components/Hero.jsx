import { FiArrowRight, FiShield, FiTruck } from 'react-icons/fi'
import { imageUrl } from '../products.js'

export default function Hero() {
  return (
    <>
      <section className="relative h-[min(680px,67vw)] min-h-[530px] max-h-[710px] overflow-hidden bg-[#292a26] text-white max-[900px]:h-[66vw] max-[900px]:min-h-[500px] max-[640px]:h-[calc(100svh_-_98px)] max-[640px]:min-h-[570px] max-[640px]:max-h-[740px]" aria-labelledby="hero-title">
        <img
          className="animate-hero-zoom h-full w-full object-cover object-[center_38%] max-[640px]:object-[58%_center] motion-reduce:animate-none"
          src={imageUrl('photo-1483985988355-763728e1935b', 1800)}
          alt="Winter clothing collection in a warm fashion setting"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,17,14,.88)_0%,rgba(12,17,14,.58)_38%,rgba(12,17,14,.08)_72%),linear-gradient(0deg,rgba(12,17,14,.48),transparent_30%)] max-[640px]:bg-[linear-gradient(90deg,rgba(8,8,8,.72),rgba(8,8,8,.18)),linear-gradient(0deg,rgba(8,8,8,.38),transparent_45%)]" />
        <div className="absolute left-[max(calc((100vw_-_1200px)/2),8%)] top-1/2 z-[1] max-w-[620px] -translate-y-[53%] animate-rise-in motion-reduce:animate-none max-[900px]:left-[8%] max-[640px]:left-[25px] max-[640px]:top-[47%] max-[640px]:-translate-y-1/2">
          <p className="m-0 flex items-center gap-[9px] text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-white/80">
            <span className="size-[6px] rounded-full bg-accent" /> NEW SEASON / 2026
          </p>
          <h1 id="hero-title" className="mt-[26px] mb-[17px] font-serif text-[clamp(62px,7.8vw,108px)] leading-[.94] font-medium tracking-[-.065em] text-white [text-shadow:0_4px_30px_rgba(0,0,0,.12)] max-[640px]:mt-6 max-[640px]:mb-[17px] max-[640px]:text-[clamp(60px,17vw,82px)]">Winter,<br /><em>made wearable.</em></h1>
          <p className="mb-[29px] max-w-[440px] text-[13px] leading-[1.9] text-white/80 max-[640px]:text-[11px]">Layered comfort. Clean silhouettes.<br />Cold-weather clothing for every day in Rohini.</p>
          <a className="inline-flex min-h-[49px] items-center justify-center gap-5 bg-[#fff0c7] px-[22px] text-[11px] font-semibold tracking-[.02em] text-[#25231f] transition-[background,color,transform] hover:-translate-y-0.5 hover:bg-[#D4B575] motion-reduce:transition-none" href="#shop">Shop the collection <FiArrowRight /></a>
        </div>
        <div className="absolute right-[9%] bottom-[67px] grid size-[100px] rotate-[12deg] place-items-center rounded-full border border-white/55 text-center text-[7px] leading-[1.45] tracking-[.12em] text-white/90 max-[640px]:right-[23px] max-[640px]:bottom-[74px] max-[640px]:size-[75px] max-[640px]:text-[6px]">
          CURATED FOR<br /><i className="font-serif text-[11px]">NORTHLINE</i><br />WINTER 26
        </div>
        <div className="absolute right-[max(calc((100vw_-_1200px)/2),8%)] bottom-7 left-[max(calc((100vw_-_1200px)/2),8%)] flex items-center gap-[18px] text-[8px] tracking-[.13em] text-white/75 max-[640px]:right-[25px] max-[640px]:bottom-[22px] max-[640px]:left-[25px] max-[640px]:gap-3 max-[640px]:text-[7px]">
          <span className="text-white">01</span>
          <span>THE WINTER EDIT</span>
          <FiArrowRight className="ml-auto text-[15px]" />
        </div>
      </section>
      <div className="flex justify-center gap-[clamp(35px,9vw,145px)] bg-surface px-5 py-[23px] text-ink max-[640px]:justify-start max-[640px]:gap-0 max-[640px]:overflow-x-auto max-[640px]:px-[22px] max-[640px]:py-[17px]" aria-label="Store benefits">
        <div className="flex items-center gap-[10px] text-[10px] max-[640px]:mr-7 max-[640px]:shrink-0 max-[640px]:text-[9px]"><FiTruck className="text-[15px] [stroke-width:1.5]" /><span>Rohini delivery only</span></div>
        <div className="flex items-center gap-[10px] text-[10px] max-[640px]:mr-7 max-[640px]:shrink-0 max-[640px]:text-[9px]"><FiShield className="text-[15px] [stroke-width:1.5]" /><span>Secure demo checkout</span></div>
        <div className="flex items-center gap-[10px] text-[10px] max-[640px]:mr-7 max-[640px]:shrink-0 max-[640px]:text-[9px]"><span>Free delivery over $150</span></div>
      </div>
    </>
  )
}
