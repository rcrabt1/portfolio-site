import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Testimonials from './components/sections/Testimonials'
import Portfolio from './components/sections/Portfolio'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import EditAbout from './pages/EditAbout'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Testimonials />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/edit" element={<EditAbout />} />
    </Routes>
  )
}

export default App
