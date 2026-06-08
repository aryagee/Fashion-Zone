import { FiArrowRight, FiInstagram } from 'react-icons/fi'

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <span className="eyebrow">Pakistani physical dress store</span>
        <h1>Pakistani Dresses for Men & Women</h1>
        <p>
          Elegant lawn suits, embroidered dresses, and gents fabric for every occasion.
          Visit our store or follow us on social media.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#collections">
            View Collection
            <FiArrowRight />
          </a>
          <a
            className="btn btn-secondary"
            href="https://www.instagram.com/fashionzoneepk?igsh=bjRuM2I5N3Q1NXc1"
            target="_blank"
            rel="noreferrer"
          >
            Follow Instagram
            <FiInstagram />
          </a>
        </div>
      </div>

      <div className="hero-media" aria-label="Fashion store showcase">
        <img
          src="/images/model-only/ladies-brown-party-model.jpg"
          alt="Pakistani model wearing an embroidered lawn dress"
        />
      </div>
    </section>
  )
}

export default Hero
