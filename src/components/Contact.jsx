import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaLocationDot,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane,
  FaPhone,
} from "react-icons/fa6";
const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const services = [
    "Managed IT Services",
    "Cloud Services",
    "Cybersecurity Services",
    "Network Services",
    "Data Analytics",
    "IT Consulting Services",
    "AI Software Solutions",
    "Website Development",
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Message Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  return (
    <motion.section
      id="contact"
      className="bg-black py-24 overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: false, amount: 0.2 }}
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT SIDE */}

          <div>

            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs uppercase tracking-[3px]">
              ● Signal Stable
            </span>

            <h2 className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-bold leading-none text-white">

              Initiate

              <span className="block text-blue-500 italic font-light">
                Contact.
              </span>

            </h2>

            <div className="mt-12 bg-[#111827] border border-gray-800 rounded-3xl p-8">

              <p className="text-gray-400 leading-8">
                Ready to grow your business with modern technology?
                Reach out today and our team will get back to you
                as soon as possible.
              </p>

              {/* Email */}

              <div className="flex items-center gap-5 mt-10">

                <div className="w-14 h-14 rounded-xl border border-gray-700 flex items-center justify-center text-blue-500 text-xl">
                  <FaEnvelope />
                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Email
                  </p>

                  <a
                    href="mailto:info@gravitick.com"
                    className="text-white text-xl font-semibold hover:text-blue-400 transition"
                  >
                    info@gravitick.com
                  </a>

                </div>

              </div>

              {/* Phone */}

              <div className="flex items-center gap-5 mt-8">

                <div className="w-14 h-14 rounded-xl border border-gray-700 flex items-center justify-center text-blue-500 text-xl">
                  <FaPhone />
                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Phone
                  </p>

                  <a
                    href="tel:+919241090269"
                    className="block text-white text-xl font-semibold hover:text-blue-400 transition"
                  >
                    +91 92410 90269
                  </a>

                  <a
                    href="tel:+919472330531"
                    className="block text-white text-xl font-semibold hover:text-blue-400 transition"
                  >
                    +91 94723 30531
                  </a>

                </div>

              </div>

              {/* Address */}

              <div className="flex items-center gap-5 mt-8">

                <div className="w-14 h-14 rounded-xl border border-gray-700 flex items-center justify-center text-blue-500 text-xl">
                  <FaLocationDot />
                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Location
                  </p>

                  <h3 className="text-white text-xl font-semibold">
                    Boring Road, Patna, Bihar
                  </h3>

                </div>

              </div>

              {/* Social */}

              <div className="flex gap-4 mt-10">

                <a
                  href="https://www.instagram.com/gravitick?igsh=MW90ZXpoMGQ1ZmVscQ%3D%3D" target="_blank" className="w-14 h-14 rounded-xl border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition"
                >
                  <FaInstagram />
                </a>

                <a target="_blank"
                  href="https://www.linkedin.com/company/gravitick/"
                  className="w-14 h-14 rounded-xl border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition"
                >
                  <FaLinkedinIn />
                </a>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 lg:p-10">

            <div className="flex items-center justify-between">

              <h3 className="text-3xl font-bold text-white">
                Get In Touch
              </h3>

              <span className="text-xs uppercase tracking-[3px] text-blue-400">
                Secure Channel
              </span>

            </div>

            <p className="mt-3 text-gray-400">
              Fill in your details and we'll contact you shortly.
            </p>

            {/* FORM START */}

            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-6"
            >
                              {/* Name & Email */}

              <div className="grid sm:grid-cols-2 gap-6">

                <div>
                  <label className="block mb-2 text-sm uppercase tracking-widest text-gray-400">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-black border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500 transition"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm uppercase tracking-widest text-gray-400">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full bg-black border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500 transition"
                  />
                </div>

              </div>

              {/* Phone & Service */}

              <div className="grid sm:grid-cols-2 gap-6">

                <div>
                  <label className="block mb-2 text-sm uppercase tracking-widest text-gray-400">
                    Phone
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    className="w-full bg-black border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500 transition"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm uppercase tracking-widest text-gray-400">
                    Select Service
                  </label>

                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-black border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500 transition"
                  >
                    <option value="">
                      Select a Service
                    </option>

                    {services.map((service) => (
                      <option
                        key={service}
                        value={service}
                      >
                        {service}
                      </option>
                    ))}

                  </select>
                </div>

              </div>

              {/* Message */}

              <div>

                <label className="block mb-2 text-sm uppercase tracking-widest text-gray-400">
                  Message
                </label>

                <textarea
                  rows="6"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  className="w-full resize-none bg-black border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500 transition"
                />

              </div>

              {/* Button */}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 cursor-pointer text-white font-semibold uppercase tracking-[3px] py-4 rounded-xl transition duration-300"
              >
                Broadcast Signal
                <FaPaperPlane />
              </button>

            </form>

          </div>

        </div>

      </div>

    </motion.section>
  );
};

export default Contact;
