import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function BrandLogo() {
  return (
    <Link className="wordmark" to="/" aria-label="Northline home">
      <img src={logo} alt="Northline" />
    </Link>
  )
}
