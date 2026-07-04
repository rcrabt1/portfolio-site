import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import EditAbout from './pages/EditAbout'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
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
