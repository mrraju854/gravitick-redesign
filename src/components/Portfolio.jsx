import { motion } from "framer-motion";
import { founders } from "../data/foundersData";
import FounderCard from "./FounderCard";

const Portfolio = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: false, amount: 0.2 }}

      id="portfolio"
      className="bg-black py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">

          <span className="inline-block px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-sm tracking-widest uppercase">
            Meet The Founders
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">The Experts Behind <span className="text-blue-500"> Gravitick</span>
          </h2>

          <p className="mt-6 text-gray-400 text-base sm:text-lg leading-8">
            Our founders combine technology, creativity, and business strategy
            to help startups and enterprises build scalable digital solutions.
          </p>

        </div>

        <div className="mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {founders.map((founder) => (
            <FounderCard key={founder.id} founder={founder}/>
          ))}
        </div>
    </div>
    
    </motion.section>
  )
}

export default Portfolio;