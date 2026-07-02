import { motion } from "framer-motion";
import { services } from "../data/serviceData";
import ServiceCard from "./ServiceCard";

const Services = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.1 }}

      id="services"
      className="bg-black py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-sm tracking-[3px] uppercase">
            Our Services
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Smart IT Solutions <span className="text-blue-500"> For Modern Businesses</span>
          </h2>

          <p className="mt-6 text-gray-400 text-base sm:text-lg leading-8">
            We deliver innovative, secure, and scalable technology solutions
            that help businesses improve efficiency, strengthen security,
            and accelerate digital growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7 mt-16">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service}/>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Services;