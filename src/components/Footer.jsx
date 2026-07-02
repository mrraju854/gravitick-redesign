import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-gray-800">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-bold text-white">
              Gravi<span className="text-blue-500">tick</span>
            </h2>

            <p className="mt-5 text-gray-400 leading-7">
              We build secure, scalable and modern digital solutions that help
              businesses grow with confidence through technology, AI and cloud
              services.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-white text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">

              <li>
                <a
                  href="#home"
                  className="text-gray-400 hover:text-blue-400 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="text-gray-400 hover:text-blue-400 transition"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="text-gray-400 hover:text-blue-400 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#clients"
                  className="text-gray-400 hover:text-blue-400 transition"
                >
                  Clients
                </a>
              </li>

              <li>
                <a
                  href="#portfolio"
                  className="text-gray-400 hover:text-blue-400 transition"
                >
                  Founders
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="text-gray-400 hover:text-blue-400 transition"
                >
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-white text-xl font-semibold">
              Follow Us
            </h3>

            <p className="mt-5 text-gray-400">
              Stay connected with us through our social platforms.
            </p>

            <div className="flex gap-4 mt-8">

              <a target="_blank"
                href="https://www.instagram.com/gravitick?igsh=MW90ZXpoMGQ1ZmVscQ%3D%3D"
                className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition duration-300"
              >
                <FaInstagram />
              </a>

              <a target="_blank"
                href="https://www.facebook.com/gravitick?rdid=yPDmkvMwagk7qW2L&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F16qDXiKTgR%2F#"
                className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition duration-300"
              >
                <FaFacebookF />
              </a>

              <a target="_blank"
                href="https://www.linkedin.com/company/gravitick/"
                className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a target="_blank"
                href="https://www.youtube.com/@gravitick"
                className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition duration-300"
              >
                <FaYoutube />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-14 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} Gravitick. All Rights Reserved.
          </p>

          <div className="flex gap-6">

            <a
              href="#"
              className="text-gray-500 hover:text-blue-400 transition"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-gray-500 hover:text-blue-400 transition"
            >
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;