import { useState } from "react";
import { FaBars,FaXmark,FaArrowRightLong } from "react-icons/fa6";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black border-b border-white/10">

      <nav className="max-w-7xl mx-auto h-20 px-6 flex justify-between items-center">

        <a href="#home" className="text-3xl font-bold tracking-wide text-white">
          Gravi<span className="text-blue-500">tick</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
            <li key={item.name}>
              <a href={item.href} className="relative text-gray-300 font-medium transition-colors duration-300 hover:text-white after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full">
              {item.name}
              </a>
            </li>
            ))}
        </ul>

        <a href="#contact" className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-full text-white font-medium transition-all duration-300 hover:scale-105">
          Get Started <FaArrowRightLong />
        </a>


        <button onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl">
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
     </nav>

      <div className={`md:hidden overflow-hidden transition-all duration-500 
       ${menuOpen ? "max-h-96" : "max-h-0"}`}>
        <div className="bg-[#111827] border-t border-white/10 px-6 py-5 space-y-5">
            {navLinks.map((item) => (

            <a key={item.name} href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block flex justify-center  text-gray-300 hover:text-blue-400 transition">
              {item.name}
            </a>

          ))}

          <a href="#contact" onClick={() => setMenuOpen(false)}
           className="flex items-center justify-center gap-2 bg-blue-600 py-3 rounded-full text-white">
            Get Started <FaArrowRightLong />
          </a>
        </div>
       </div>
    </header>
  )
}

export default Navbar;