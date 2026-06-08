import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Collections from './components/Collections'
import About from './components/About'
import Gallery from './components/Gallery'
import SocialLinks from './components/SocialLinks'
import Contact from './components/Contact'
import ScrollTopButton from './components/ScrollTopButton'
import Footer from './components/Footer'

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <About />
        <SocialLinks />
        <Contact />
      </main>
      <Footer />
      <ScrollTopButton />
    </div>
  )
}

export default App
