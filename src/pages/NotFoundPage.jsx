import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[53vh] w-[min(1200px,calc(100%_-_88px))] flex-col items-start justify-center py-[52px] pb-[100px] max-[900px]:w-[calc(100%_-_52px)] max-[640px]:w-[calc(100%_-_36px)] max-[640px]:py-[34px] max-[640px]:pb-[70px]">
      <p className="m-0 text-[9px] leading-[1.5] font-semibold tracking-[.17em] text-muted">PAGE NOT FOUND</p>
      <h1 className="mt-[10px] mb-[26px] font-serif text-[50px] leading-[1.05] font-medium tracking-[-.05em] max-[640px]:text-[42px]">We couldn't find that page.</h1>
      <Link className="inline-flex min-h-[49px] items-center justify-center gap-5 bg-[#fff0c7] px-[22px] text-[11px] font-semibold text-[#25231f] hover:bg-[#D4B575]" to="/">Back to clothing <FiArrowRight /></Link>
    </main>
  )
}
