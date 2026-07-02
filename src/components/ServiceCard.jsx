import { FaArrowRight, FaEye } from "react-icons/fa6";

const ServiceCard = ({ service }) => {
  const Icon = service.icon;

  return (
    <div className="group bg-[#111827] border border-gray-800 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]">

      <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 text-2xl transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white"> <Icon /> </div>

      <h3 className="mt-6 text-xl font-semibold text-white"> {service.title} </h3>

      <p className="mt-4 text-gray-400 leading-7"> {service.description} </p>

      <div className="mt-auto pt-8 flex flex-col sm:flex-row gap-3">
        <a href="#contact" className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 text-sm px-2 rounded-xl transition-all duration-300 hover:scale-105">
          Start Project <FaArrowRight className="text-sm" />
        </a>

        <a href="#about" className="flex-1 text-sm flex items-center justify-center gap-2 border border-blue-500 text-blue-400 hover:bg-blue-500 py-3 hover:text-white py-3 rounded-xl transition-all duration-300 hover:scale-105">
          View Work <FaEye className="text-sm" />
        </a>
      </div>
    </div>
  )
}

export default ServiceCard;