import { motion } from "framer-motion"
import { features } from "../data/aboutData"
import about from "../assets/about.jpg"
import { FaArrowRight } from "react-icons/fa6"

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: false, amount: 0.2 }}

      id="about"
      className="bg-black py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="max-w-3xl mx-auto text-center mb-16">

          <span className="inline-block px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm tracking-widest uppercase">
            About Us
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"> Building Future Ready
           <span className="text-blue-500"> Digital Solutions</span>
          </h2>
          <p className="mt-6 text-gray-400 text-base sm:text-lg leading-8">
            Gravitick helps startups and growing businesses transform ideas into scalable digital solutions. From AI software to cloud infrastructure and cybersecurity.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="bg-[#111827] border border-gray-800 rounded-xl p-5 transition duration-300 hover:border-blue-500 hover:-translate-y-2">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 text-xl"> <Icon /> </div>
                    <h3 className="mt-4 text-white font-semibold text-lg"> {item.title} </h3>
                    <p className="mt-3 text-sm text-gray-400 leading-6"> {item.description}</p>
                </div>
                )
            })}
         </div>

          <div className="relative flex justify-center items-center">
            <div className="absolute w-60 h-60 sm:w-72 sm:h-72 lg:w-[420px] lg:h-[420px] bg-blue-600/20 blur-[120px] rounded-full"></div>

            <img src={about} alt="About Gravitick" className ="relative z-10 h-[280px] sm:h-[360px] md:h-[450px] lg:h-[520px] xl:h-[580px] w-auto object-contain drop-shadow-[0_0_35px_rgba(59,130,246,0.25)]"/>
          </div>

        </div>

        <div className="flex justify-center mt-10">
          <a  href="#contact" className="inline-flex items-center gap-2 bg-blue-600           hover:bg-blue-500 px-8 py-3 rounded-xl text-white transition duration-300 hover:scale-105">
            Contact Us <FaArrowRight />
          </a>

        </div>
    </div>
    
    </motion.section>
  )
}

export default About;