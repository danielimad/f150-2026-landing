import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Specs from './components/Specs'
import Features from './components/Features'
import Design from './components/Design'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-steel-950 text-steel-100 selection:bg-ignite-500/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Specs />
        <Features />
        <Design />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
