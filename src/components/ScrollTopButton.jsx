import { useEffect, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowUp } from 'react-icons/fi'

function ScrollTopButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 420)

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <a
        className={isVisible ? 'floating-order visible' : 'floating-order'}
        href="https://wa.me/923008046385"
        target="_blank"
        rel="noreferrer"
        aria-label="Order now on WhatsApp"
      >
        <FaWhatsapp />
        <span>Order Now</span>
      </a>
      <button
        className={isVisible ? 'scroll-top visible' : 'scroll-top'}
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <FiArrowUp />
      </button>
    </>
  )
}

export default ScrollTopButton
