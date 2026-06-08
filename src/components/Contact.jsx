import { FiClock, FiMail, FiMapPin, FiNavigation, FiPhone } from 'react-icons/fi'

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="contact-card">
        <div>
          <span className="eyebrow">Contact</span>
          <h2>Visit us for your next outfit</h2>
          <p>Message or call us to ask about available stock, sizes, brands, and new arrivals.</p>
        </div>

        <div className="contact-list">
          <div>
            <FiMapPin />
            <span>
              <strong>Store Address</strong>
              Main Market, Your City, Pakistan
            </span>
          </div>
          <div>
            <FiPhone />
            <span>
              <strong>Phone / WhatsApp</strong>
              WhatsApp: 0300 8046385 | Phone: 0300 8046385, 0314 2446385
            </span>
          </div>
          <div>
            <FiMail />
            <span>
              <strong>Email</strong>
              afzalhbl0786@gmail.com
            </span>
          </div>
          <div>
            <FiClock />
            <span>
              <strong>Opening Hours</strong>
              Monday to Sunday, 8:00 AM - 10:00 PM
            </span>
          </div>
        </div>

        <a className="btn btn-primary contact-map" href="https://maps.app.goo.gl/3UKCMJ1FRzXV9Y7LA?g_st=ic" target="_blank" rel="noreferrer">
          Google Map
          <FiNavigation />
        </a>
      </div>
    </section>
  )
}

export default Contact
