import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Service from './components/Service'
import About from './components/About'
import Clients from './components/Clients'
import Counter from './components/Counter'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Service />
      <About />
      <Clients />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  )
}

export default App
