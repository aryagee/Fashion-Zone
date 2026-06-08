import { FiMapPin, FiStar, FiUsers } from 'react-icons/fi'

const highlights = [
  { icon: <FiUsers />, label: 'Ladies suits & gents fabric' },
  { icon: <FiStar />, label: 'Premium brand selection' },
  { icon: <FiMapPin />, label: 'Visit our physical store' },
]

function About() {
  return (
    <section className="about section" id="about">
      <div className="about-copy">
        <span className="eyebrow">About store</span>
        <h2>A Pakistani fashion store for elegant everyday dressing</h2>
        <p>
          We are a physical dress store offering stylish Pakistani lawn suits, embroidered
          dresses, and quality gents fabric. Our goal is to help customers find elegant,
          comfortable, and trendy clothing for every event.
        </p>
        <div className="brand-strip">
          <span>Nishat</span>
          <span>Bin Saeed</span>
          <span>Sapphire</span>
          <span>Maria B</span>
          <span>Khadi</span>
          <span>Saya</span>
          <span>Breeze</span>
          <span>LAAM</span>
          <span>Sana Safinaz</span>
        </div>
      </div>

      <div className="about-panel">
        {highlights.map((item) => (
          <div className="highlight" key={item.label}>
            <span>{item.icon}</span>
            <strong>{item.label}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About
