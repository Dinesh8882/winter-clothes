import BrandLogo from './BrandLogo.jsx'

export default function Footer() {
  return (
    <footer className="bg-surface px-[max(6.8%,calc((100%_-_1320px)/2))] pt-[42px] pb-5 text-ink max-[640px]:px-6 max-[640px]:pt-11 max-[640px]:pb-[17px]">
      <div className="flex justify-between pb-[50px] max-[640px]:flex-col max-[640px]:gap-9 max-[640px]:pb-9">
        <div>
          <BrandLogo size="footer" />
          <p className="mt-[14px] text-[10px] leading-[1.8] text-accent">Everyday clothing, delivered in Rohini.</p>
        </div>
        <p className="my-0 self-center text-[11px] text-muted">Delivery is available only in Rohini.</p>
      </div>
      <div className="flex justify-between border-t border-line pt-[18px] text-[8px] tracking-[.1em] text-muted max-[640px]:flex-wrap max-[640px]:gap-[14px] max-[640px]:text-[7px]">
        <span>© 2026 NORTHLINE GOODS</span>
        <span className="max-[640px]:order-3 max-[640px]:w-full">ROHINI DELIVERY ONLY</span>
      </div>
    </footer>
  )
}
