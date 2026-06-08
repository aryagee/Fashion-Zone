import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

const links = ['Home', 'Collections', 'About', 'Social', 'Contact']

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const handleClick = () => setIsOpen(false)

  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={handleClick}>
        <span className="brand-mark">F</span>
        <span>Fashion Zone </span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setIsOpen((value) => !value)}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </button>

      <nav className={isOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} onClick={handleClick}>
            {link}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
