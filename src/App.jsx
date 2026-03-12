import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import Destinations from './components/Destinations'
import Promo from './components/Promo'
import WhyUs from './components/WhyUs'
import Reviews from './components/Reviews'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <Destinations />
      <Promo />
      <WhyUs />
      <Reviews />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
