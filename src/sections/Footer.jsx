import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope, FaPhoneAlt, FaArrowUp, FaHeart } from "react-icons/fa";
import { IoRocketSharp } from "react-icons/io5";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#project" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/aadesh-sonawane-9baa951b6/",
    },
    {
      icon: <FaGithub />,
      name: "GitHub",
      href: "https://github.com/aadeshsonawane",
    },
    {
      icon: <FaEnvelope />,
      name: "Email",
      href: "mailto:aadeshsonawane307@gmail.com",
    },
    {
      icon: <FaPhoneAlt />,
      name: "Phone",
      href: "tel:+918805606015",
    },
  ];

  return (
    <footer className="relative bg-black text-white pt-16 pb-12 overflow-hidden select-none border-t border-white/10">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[50vw] h-[25vw] max-w-[600px] max-h-[300px] rounded-full bg-gradient-to-t from-cyan-600/15 via-purple-700/10 to-transparent blur-[140px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center justify-between pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="md:col-span-5 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#08bf8f] to-[#302b63]">
                Aadesh Sonawane
              </span>
            </h3>
            <p className="text-sm text-cyan-400 font-semibold mt-1">
              Full Stack Developer • Pune, Maharashtra
            </p>
            <p className="text-gray-400 text-xs sm:text-sm mt-3 max-w-md mx-auto md:mx-0 leading-relaxed">
              Crafting modern, high-performance web applications with clean architecture and responsive user experiences.
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-4 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-gray-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-cyan-300 transition-colors relative group py-1"
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Social Icons & Back to Top Col */}
          <div className="md:col-span-3 flex flex-col items-center md:items-end gap-4">
            <div className="flex items-center gap-3 text-lg">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-cyan-400/50 hover:bg-cyan-950/40 hover:scale-110 hover:shadow-[0_0_15px_rgba(28,216,210,0.4)] transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-cyan-300 transition-colors px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40"
            >
              <span>Back to Top</span>
              <IoRocketSharp className="text-cyan-400 -rotate-45" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} <span className="text-white font-medium">Aadesh Sonawane</span>. All rights reserved.
          </p>

          <p className="flex items-center justify-center gap-1.5">
            <span>Built with passion in</span>
            <span className="text-white font-medium">Pune, Maharashtra</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;