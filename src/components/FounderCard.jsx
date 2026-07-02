import { FaLinkedinIn, FaInstagram } from "react-icons/fa6";

const FounderCard = ({ founder }) => {
  return (
    <div className="group bg-[#111827] border border-gray-800 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 h-full flex flex-col">
      <div className="flex items-start justify-between gap-4">

        <img src={founder.image} alt={founder.name} className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"/>

        <div className="text-right">
          <p className="text-blue-500 font-semibold text-xs sm:text-sm">
            {String(founder.id).padStart(2, "0")}
          </p>
          <span className="mt-2 inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-widest text-gray-400">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Active
          </span>

        </div>
      </div>

      <div className="mt-6 flex-1">

        <h3 className="text-xl sm:text-2xl font-bold text-white">
          {founder.name}
        </h3>

        <p className="mt-2 text-xs sm:text-sm uppercase tracking-[2px] text-blue-400">
          {founder.role}
        </p>

        <p className="mt-4 text-sm sm:text-base text-gray-400 leading-7">
          {founder.description}
        </p>

      </div>

      <div className="mt-6 pt-5 border-t border-gray-800 flex gap-3">

        <a href={founder.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition duration-300">
          <FaLinkedinIn size={16} />
        </a>

        <a href={founder.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition duration-300">
          <FaInstagram size={16} />
        </a>

      </div>
    </div>
  )
}

export default FounderCard;