import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function BrandLogo({ size = 'header' }) {
  const dimensions = size === 'footer'
    ? 'h-[86px] w-[130px] max-[640px]:h-16 max-[640px]:w-[98px]'
    : 'h-[68px] w-[104px] max-[640px]:h-[54px] max-[640px]:w-[82px] max-[640px]:justify-self-center'

  return (
    <Link
      className={`flex ${dimensions} items-center justify-center justify-self-start overflow-hidden bg-transparent`}
      to="/"
      aria-label="Northline home"
    >
      <img className="h-full w-full object-contain invert grayscale contrast-[4] mix-blend-multiply" src={logo} alt="Northline" />
    </Link>
  )
}
