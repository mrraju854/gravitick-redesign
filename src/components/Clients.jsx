import { motion } from "framer-motion";
import { clients } from "../data/clientsData";
import Counter from "./Counter";

const Clients = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: false, amount: 0.2 }}

      id="clients"
      className="bg-black py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">

          <span className="inline-block px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-sm uppercase tracking-widest">
            Our Clients
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Trusted By
            <span className="text-blue-500"> Amazing Businesses</span>
          </h2>

          <p className="mt-6 text-gray-400 text-base sm:text-lg leading-8">
            We proudly collaborate with startups, educational institutions,
            and growing businesses by delivering secure IT solutions,
            AI-powered software, cloud infrastructure, and modern websites.
          </p>

        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mt-16">
           {clients.map((client) => (
            <div key={client.id} className="group bg-[#111827] border border-gray-800 rounded-2xl p-6 flex flex-col items-center justify-center transition duration-300 hover:border-blue-500 hover:-translate-y-2">

            <img src={client.logo} alt={client.name} className="w-16 h-16 object-contain transition duration-300 group-hover:scale-110"/>
            <h3 className="mt-5 text-white text-sm text-center font-medium">{client.name}</h3>

            </div>
          ))}

        </div>
        <div className="mt-24 grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Delivering Results <span className="text-blue-500"> That Matter</span>
            </h3>
            <p className="mt-6 text-gray-400 text-base sm:text-lg leading-8">We help businesses transform ideas into scalable digital solutions. Our commitment to quality, innovation, and long-term partnerships enables brands to grow with confidence.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex justify-center items-center">
                <div className="w-72 h-72 rounded-full bg-blue-600/10 blur-[110px]"></div>
            </div>

            <div className="relative bg-[#111827] border border-gray-800 rounded-3xl p-10 text-center">
              <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-blue-500">
               <Counter end={250} suffix="+"/>
              </h2>
              <p className="mt-5 text-xl text-white font-semibold">
                Happy Clients
              </p>
              <p className="mt-3 text-gray-400 leading-7">Helping businesses achieve digital success through innovative IT services and technology solutions.
              </p>

            </div>

          </div>

        </div>

      </div>
    </motion.section>
  )
}

export default Clients;