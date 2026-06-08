const ladiesImages = [
  '/images/model-only/ladies-black-blue-model.jpg',
  '/images/model-only/ladies-brown-party-model.jpg',
  '/images/model-only/ladies-green-model.jpg',
  '/images/model-only/ladies-floral-model.jpg',
  '/images/model-only/ladies-embroidered-model.jpg',
]

const mensImages = [
  '/images/model-only/mens-mustard-model.png',
  '/images/model-only/mens-maroon-model.png',
]

function Gallery() {
  return (
    <section className="section" id="gallery">
      <div className="section-heading">
        <span className="eyebrow">Gallery</span>
        <h2>Model looks and latest suits</h2>
        <p>Browse Pakistani lawn, embroidered suits, and fresh store arrivals before visiting or messaging.</p>
      </div>
      <div className="gallery-group">
        <h3 className="group-title">Ladies Looks</h3>
        <div className="gallery-grid">
          {ladiesImages.map((image, index) => (
            <figure className="gallery-card" key={image}>
              <img src={image} alt={`Pakistani ladies dress gallery ${index + 1}`} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>

      <div className="gallery-group">
        <h3 className="group-title">Men Looks</h3>
        <div className="gallery-grid mens-gallery">
          {mensImages.map((image, index) => (
            <figure className="gallery-card" key={image}>
              <img src={image} alt={`Pakistani men dress gallery ${index + 1}`} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
