import { FiInstagram } from 'react-icons/fi'

function CollectionCard({ title, desc, image }) {
  return (
    <article className="collection-card">
      <img src={image} alt={title} loading="lazy" />
      <div className="card-body">
        <h3>{title}</h3>
        <p>{desc}</p>
        <a
          className="text-button"
          href="https://www.instagram.com/fashionzoneepk?igsh=bjRuM2I5N3Q1NXc1"
          target="_blank"
          rel="noreferrer"
        >
          <FiInstagram />
          View on Instagram
        </a>
      </div>
    </article>
  )
}

export default CollectionCard
