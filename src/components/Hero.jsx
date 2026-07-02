import React from 'react'
import { motion } from 'framer-motion'
import hero from '../assets/hero.png'

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.3 }}
    >
    <section id="home" className="relative min-h-screen bg-black flex items-center">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-5">

          <div className="text-center lg:text-left">
            <span className="inline-block px-5 py-2 rounded-full border border-blue-400/40 bg-blue-500/10 text-blue-400 text-sm">
             Trusted IT & AI Solutions
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Empowering <span className="text-blue-500"> Businesses </span> Through Smart Technology
            </h1>

            <p className="mt-8 mx-auto lg:mx-0 text-gray-400 text-base sm:text-lg leading-8 max-w-xl">
              Gravitick helps startups and enterprises build secure cloud infrastructure AI-powered software, scalable websites,cybersecurity solutions, and managed IT services.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">

              <a href='#contact' className="px-6 sm:px-8 py-3 cursor-pointer transition duration-300 hover:bg-transparent hover:text-blue-300 md:text-lg text-white rounded-full bg-blue-600 hover:bg-blue-500 transition">
                Get Started
              </a>

              <a href='#services' className="px-6 sm:px-8 hover:bg-blue-500 hover:text-white transition cursor-pointer duration-300 py-3 md:text-lg rounded-full border border-blue-400 text-blue-300 transition">
                Our Services
              </a>

            </div>
          </div>

          <motion.img 
            src={hero}
            alt="Hero Image"
            className="mx-auto w-[260px] sm:w-[320px] md:w-[420px] lg:w-[520px] xl:w-[580px] object-contain"
            animate={{y: [0, -25, 0]}}
            transition={{duration: 4, repeat: Infinity, ease: "easeInOut"}}
          />
        </div>
       </div>
    </section>
    </motion.div>
  )
}

export default Hero;