import { FiArrowRight, FiShield, FiTruck } from 'react-icons/fi'
import { imageUrl } from '../products.js'

export default function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={imageUrl('photo-1483985988355-763728e1935b', 1800)}
          alt="Winter clothing collection in a warm fashion setting"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> NEW SEASON / 2026</p>
          <h1 id="hero-title">Winter,<br /><em>made wearable.</em></h1>
          <p className="hero-description">Layered comfort. Clean silhouettes.<br />Cold-weather clothing for every day in Rohini.</p>
          <a className="button button-light" href="#shop">Shop the collection <FiArrowRight /></a>
        </div>
        <div className="hero-stamp">
          CURATED FOR<br /><i>NORTHLINE</i><br />WINTER 26
        </div>
        <div className="hero-note">
          <span>01</span>
          <span>THE WINTER EDIT</span>
          <FiArrowRight />
        </div>
      </section>
      <div className="benefit-strip" aria-label="Store benefits">
        <div><FiTruck /><span>Rohini delivery only</span></div>
        <div><FiShield /><span>Secure demo checkout</span></div>
        <div><span>Free delivery over $150</span></div>
      </div>
    </>
  )
}
