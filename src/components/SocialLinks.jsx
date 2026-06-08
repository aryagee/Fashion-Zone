import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'

const socialLinks = [
  { label: 'WhatsApp', icon: <FaWhatsapp />, href: 'https://wa.me/923008046385' },
  { label: 'WhatsApp Group', icon: <FaWhatsapp />, href: 'https://chat.whatsapp.com/BvwYWpDNjlQ7eY7S7pdVXh' },
  { label: 'Instagram', icon: <FaInstagram />, href: 'https://www.instagram.com/fashionzoneepk?igsh=bjRuM2I5N3Q1NXc1' },
  { label: 'Facebook', icon: <FaFacebookF />, href: 'https://www.facebook.com/share/p/1RGPufe4uj/' },
  { label: 'Email', icon: <FiMail />, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=afzalhbl0786@gmail.com' },
  { label: '0300 8046385', icon: <FiPhone />, href: 'tel:+923008046385' },
  { label: '0314 2446385', icon: <FiPhone />, href: 'tel:+923142446385' },
  { label: 'Google Maps', icon: <FiMapPin />, href: 'https://maps.app.goo.gl/3UKCMJ1FRzXV9Y7LA?g_st=ic' },
]

function SocialLinks() {
  return (
    <section className="social-section section" id="social">
      <div className="section-heading">
        <span className="eyebrow">Social</span>
        <h2>Connect with the store</h2>
        <p>Navigate directly to our social pages, WhatsApp, phone, email, or map location.</p>
      </div>
      <div className="social-grid">
        {socialLinks.map((link) => {
          const opensApp = link.href.startsWith('mailto:') || link.href.startsWith('tel:')

          return (
            <a
              className={`social-button ${link.label === 'WhatsApp' ? 'whatsapp-button' : ''}`}
              key={link.label}
              href={link.href}
              target={opensApp ? undefined : '_blank'}
              rel={opensApp ? undefined : 'noreferrer'}
            >
              {link.icon}
              <span>{link.label}</span>
            </a>
          )
        })}
      </div>
    </section>
  )
}

export default SocialLinks
