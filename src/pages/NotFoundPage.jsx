import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

export default function NotFoundPage() {
  return (
    <main className="page-shell empty-checkout">
      <p className="eyebrow">PAGE NOT FOUND</p>
      <h1>We couldn't find that page.</h1>
      <Link className="button button-dark" to="/">Back to clothing <FiArrowRight /></Link>
    </main>
  )
}
