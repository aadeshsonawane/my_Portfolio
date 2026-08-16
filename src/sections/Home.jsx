import { useState, useMemo, useEffect } from "react";
import ParticlesBackground from "../components/ParticlesBackground";
import { motion } from "framer-motion";
import { MdOutlineDownloadForOffline } from "react-icons/md";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import avatar from "/Avatar.png"


const social =[{
  icon: <FaLinkedin />,
   link: "https://www.linkedin.com/in/aadesh-sonawane-9baa951b6/",
   label: "Linkedin"
}, {
  icon:<FaGithub />,
  link:"https://github.com/aadeshsonawane",
  label: "Github"
}]

export default function Home() {
  const roles = useMemo(() => ["Web Developer","MERN Stack Developer","Full Stack Developer","React Developer"],[]);
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  // const [blink, setBlink] = useState(true);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const currentRole = roles[index];

    if (!deleting && subIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setSubIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else if (!deleting && subIndex === currentRole.length) {
      const timeout = setTimeout(() => {
        setDeleting(true);
      }, 1800);
      return () => clearTimeout(timeout);
    } else if (deleting && subIndex > 0) {
      const timeout = setTimeout(() => {
        setSubIndex(prev => prev - 1);
      }, 50);
      return () => clearTimeout(timeout);
    } else if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex(prev => (prev + 1) % roles.length);
    }
  }, [subIndex, deleting, index, roles]);

  return (
        <section id="home" className="w-full h-screen relative bg-black overflow-hidden">
          <ParticlesBackground/>
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-24 -left-24 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-br from-purple-600/40 via-indigo-700/25 to-transparent blur-[120px] animate-pulse"></div>

            <div className="absolute top-8 -right-20 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-gradient-to-bl from-blue-500/35 via-purple-800/20 to-transparent blur-[120px] animate-pulse delay-1000"></div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-gradient-to-r from-purple-800/25 via-blue-800/20 to-indigo-900/25 blur-[140px] animate-pulse delay-500"></div>

            <div className="absolute -bottom-20 -left-10 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-gradient-to-tr from-teal-500/30 via-blue-800/20 to-transparent blur-[120px] animate-pulse delay-700"></div>

            <div className="absolute -bottom-24 -right-24 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-tl from-indigo-600/40 via-purple-800/25 to-transparent blur-[120px] animate-pulse delay-300"></div>
          </div>

          <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
            <div className="flex flex-col items-center lg:items-start justify-center text-center lg:text-left">
              <div className="w-full max-w-lg lg:max-w-xl">
                <motion.div
                  className="text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide"  
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">
                    {roles[index].slice(0, subIndex)}
                  </span>
                  <span className="inline-block ml-1 w-0.5 h-6 bg-cyan-400 animate-pulse align-middle"></span>
               
                  <br />
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#08bf8f] to-[#302b63] drop-shadow-lg"
                  >
                    Hello, I'm
                  </motion.h1>

                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="block text-3xl sm:text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 font-bold mt-1"
                  >
                    Aadesh Sonawane
                  </motion.span>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-gray-400 text-sm sm:text-base lg:text-lg font-normal leading-relaxed mt-4 max-w-lg mx-auto lg:mx-0"
                  >
                    A passionate Full Stack Developer focused on building modern, responsive, and user-friendly web applications. Hands-on experience with HTML, CSS, JavaScript, Bootstrap, and React — turning ideas into real-world projects.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-8 flex flex-wrap gap-4 items-center justify-center lg:justify-start text-base"
                  >
                    <a
                      href="#project"
                      className="px-6 py-3 rounded-full font-medium text-white bg-gradient-to-r from-[#1cd8d2] via-[#08bf8f] to-[#302b63] hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg shadow-teal-500/20"
                    >
                      See my work
                    </a>
                    <a
                      href="/Resume.pdf"
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full font-medium text-black bg-white hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-lg"
                    >
                      <MdOutlineDownloadForOffline className="text-xl" /> Download CV
                    </a>
                  </motion.div>
                </motion.div>

                {/* Social Icons */}
                <div className="mt-8 flex items-center gap-5 text-2xl justify-center lg:justify-start">
                  {social.map((item, idx) => (
                    <motion.a
                      key={item.label}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.5 + idx * 0.1 }}
                      className="text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 p-2 rounded-full hover:bg-white/5"
                      aria-label={item.label}
                    >
                      {item.icon}
                    </motion.a>
                  ))}   
                </div>
              </div>  
            </div>

            {/* Right Avatar Column with Floating Movement */}
            <div className="flex items-center justify-center lg:justify-start relative lg:-ml-6 xl:-ml-12">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[440px] md:h-[440px] lg:w-[480px] lg:h-[480px] xl:w-[520px] xl:h-[520px] flex items-center justify-center">
                {/* Glow ring behind avatar */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/25 via-purple-500/20 to-pink-500/25 blur-3xl animate-pulse"></div>

                <motion.img
                  src={avatar}
                  alt="Aadesh Sonawane Avatar"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -16, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.8 },
                    scale: { duration: 0.8 },
                    y: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_35px_rgba(28,216,210,0.2)]"
                />
              </div>
            </div>
          </div>
        </section>
  )
}