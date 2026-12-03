import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { clothingCategories } from '../categories.js'

export default function ClothingCategories() {
  return (
    <section id="categories" className="clothing-categories" aria-labelledby="clothing-categories-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">SHOP BY STYLE</p>
          <h2 id="clothing-categories-title">Clothing Categories</h2>
        </div>
      </div>
      <div className="category-card-grid">
        {clothingCategories.map((category) => (
          <Link
            className="category-card"
            to={`/?category=${encodeURIComponent(category.name)}#shop`}
            key={category.id}
          >
            <img
              src={category.image}
              alt={category.name}
              style={{ objectPosition: category.imagePosition }}
              loading="lazy"
            />
            <div className="category-card-content">
              <h3>{category.name}</h3>
              <span>Explore <FiArrowRight /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
