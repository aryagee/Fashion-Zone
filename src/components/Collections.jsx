import CollectionCard from './CollectionCard'

const ladiesCollections = [
  {
    title: 'Women Lawn Suits',
    desc: 'Lydeis Lown 2pc and 3pc cotton, bana dora, korishia, and embroidery styles.',
    image: '/images/model-only/ladies-black-blue-model.jpg',
  },
  {
    title: 'Party Wear',
    desc: 'Premium outfits for weddings, events, family functions, and celebrations.',
    image: '/images/model-only/ladies-brown-party-model.jpg',
  },
  {
    title: 'Casual Wear',
    desc: 'Comfortable daily wear with clean cuts, soft colors, and easy styling.',
    image: '/images/model-only/ladies-floral-model.jpg',
  },
  {
    title: 'Traditional Wear',
    desc: 'Elegant traditional suits and embroidered pieces for classic occasions.',
    image: '/images/model-only/ladies-green-model.jpg',
  },
  {
    title: 'Embroidered Suits',
    desc: 'Graceful embroidered lawn designs with premium dupatta styling.',
    image: '/images/model-only/ladies-embroidered-model.jpg',
  },
  {
    title: 'Designer Lawn',
    desc: 'Soft Pakistani lawn with delicate floral embroidery and graceful dupatta styling.',
    image: '/images/model-only/ladies-traditional-model.jpg',
  },
]

const mensCollections = [
  {
    title: 'Men Soft Cotton',
    desc: 'Stitched shalwar kameez look inspired by premium soft cotton fabric.',
    image: '/images/model-only/mens-mustard-model.png',
  },
  {
    title: 'Men Wash & Wear',
    desc: 'Deep maroon wash-and-wear shalwar kameez style for gents.',
    image: '/images/model-only/mens-maroon-model.png',
  },
  {
    title: 'New Arrivals',
    desc: 'Fresh charcoal khadar style with a premium stitched shalwar kameez look.',
    image: '/images/model-only/mens-charcoal-model.png',
  },
]

function Collections() {
  return (
    <section className="section" id="collections">
      <div className="section-heading">
        <span className="eyebrow">Our collection</span>
        <h2>Pakistani dress styles for every moment</h2>
        <p>Explore our physical store selection of ladies suits, embroidered wear, and gents fabric.</p>
      </div>
      <div className="collection-group">
        <h3 className="group-title">Ladies Collection</h3>
        <div className="collections-grid">
          {ladiesCollections.map((item) => (
            <CollectionCard key={item.title} {...item} />
          ))}
        </div>
      </div>

      <div className="collection-group">
        <h3 className="group-title">Men Collection</h3>
        <div className="collections-grid mens-grid">
          {mensCollections.map((item) => (
            <CollectionCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Collections
