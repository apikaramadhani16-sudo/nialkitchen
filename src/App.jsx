import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ToppingsSection from './components/ToppingsSection'
import OrderSection from './components/OrderSection'
import HowToOrderSection from './components/HowToOrderSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#3B2314]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ToppingsSection />
        <OrderSection />
        <HowToOrderSection />
      </main>
      <Footer />
    </div>
  )
}
