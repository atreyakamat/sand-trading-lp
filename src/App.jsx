import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Gallery from './components/Gallery'
import WhyChooseUs from './components/WhyChooseUs'
import ServiceArea from './components/ServiceArea'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-sand-50">
      <Hero />
      <About />
      <Products />
      <Gallery />
      <WhyChooseUs />
      <ServiceArea />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
