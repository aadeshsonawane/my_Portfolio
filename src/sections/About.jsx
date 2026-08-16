import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaReact, FaNodeJs, FaAward, FaLayerGroup, FaBolt, FaArrowRight } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import avatar from "/Avatar.png";

const About = () => {
  // 3D Card Tilt State using Framer Motion
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for 3D physics
  const springConfig = { damping: 25, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const stats = [
    {
      icon: <FaAward className="text-xl text-cyan-400" />,
      label: "Experience",
      value: "1+ Years",
      sub: "Hands-on Dev",
    },
    {
      icon: <FaLayerGroup className="text-xl text-teal-300" />,
      label: "Speciality",
      value: "Full Stack",
      sub: "React & MERN",
    },
    {
      icon: <FaBolt className="text-xl text-purple-400" />,
      label: "Focus",
      value: "Performance",
      sub: "& Delightful UX",
    },
  ];

  return (
    <section
      id="about"
      className="w-full min-h-screen py-24 relative bg-black text-white flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-br from-cyan-500/30 via-teal-600/20 to-transparent blur-[130px] animate-pulse"></div>

        <div className="absolute top-10 -right-20 w-[32vw] h-[32vw] max-w-[420px] max-h-[420px] rounded-full bg-gradient-to-bl from-purple-600/30 via-blue-600/20 to-transparent blur-[130px] animate-pulse delay-1000"></div>

        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[38vw] h-[38vw] max-w-[480px] max-h-[480px] rounded-full bg-gradient-to-r from-teal-500/25 via-cyan-600/20 to-indigo-900/25 blur-[140px] animate-pulse delay-500"></div>

        <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[38vw] h-[38vw] max-w-[480px] max-h-[480px] rounded-full bg-gradient-to-r from-purple-800/30 via-pink-600/20 to-blue-900/20 blur-[140px] animate-pulse delay-700"></div>

        <div className="absolute -bottom-20 -left-10 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-gradient-to-tr from-emerald-500/25 via-teal-800/20 to-transparent blur-[120px] animate-pulse delay-300"></div>

        <div className="absolute -bottom-24 -right-24 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-tl from-indigo-600/30 via-purple-700/20 to-cyan-500/15 blur-[130px] animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
    
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center lg:justify-start gap-2 mb-10"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(28,216,210,0.2)]">
            <HiSparkles className="text-cyan-400 animate-spin text-sm" style={{ animationDuration: '4s' }} /> About Me
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
            style={{ perspective: 1200 }}
          >
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] cursor-pointer select-none"
            >
              <motion.div
                style={{
                  rotateX: isHovered ? rotateX : 0,
                  rotateY: isHovered ? rotateY : 0,
                  transformStyle: "preserve-3d",
                }}
                animate={
                  !isHovered
                    ? { y: [0, -10, 0] }
                    : { y: 0 }
                }
                transition={
                  !isHovered
                    ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.3 }
                }
                className="relative w-full h-full rounded-3xl p-3 bg-gradient-to-br from-white/15 via-white/5 to-white/0 border border-cyan-500/30 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(28,216,210,0.2)] transition-shadow duration-500 hover:shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_45px_rgba(28,216,210,0.45)]"
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-b from-slate-900/90 to-black border border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-teal-500/15 to-purple-600/20 opacity-70"></div>
                  
                  <img
                    src={avatar}
                    alt="Aadesh Sonawane"
                    className="relative z-10 w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />

                  <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-white/10 opacity-60"></div>
                  
                  <div className="absolute bottom-4 left-4 right-4 z-30 px-4 py-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">Aadesh Sonawane</h4>
                      <p className="text-xs text-cyan-400 font-medium">Full Stack Developer</p>
                    </div>
                  </div>
                </div>

                <div
                  style={{ transform: "translateZ(45px)" }}
                  className="absolute -top-3 -right-3 z-30 p-3 rounded-2xl bg-slate-900/90 border border-cyan-400/40 backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.6),0_0_15px_rgba(28,216,210,0.4)]"
                >
                  <FaReact className="text-2xl text-cyan-400 animate-spin" style={{ animationDuration: '10s' }} />
                </div>

                <div
                  style={{ transform: "translateZ(40px)" }}
                  className="absolute -bottom-3 -left-3 z-30 p-3 rounded-2xl bg-slate-900/90 border border-teal-400/40 backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.6),0_0_15px_rgba(0,191,143,0.4)]"
                >
                  <FaNodeJs className="text-2xl text-emerald-400" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">
                Aadesh Sonawane
              </span>
            </h2>

            <div className="mt-2 flex items-center justify-center lg:justify-start gap-2">
              <span className="text-lg sm:text-xl font-semibold text-gray-200">
                Full Stack Developer
              </span>
              {/* <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span> */}
              {/* <span className="text-sm text-cyan-400 font-medium tracking-wide">
                Available for Projects
              </span> */}
            </div>

            <div className="mt-6 space-y-3.5 text-gray-300 text-base sm:text-lg leading-relaxed font-normal">
              <p>
                I'm <span className="text-white font-semibold">Aadesh Vasantrao Sonawane</span>, a passionate <span className="text-cyan-300 font-medium">Full Stack Developer</span> focused on building modern, responsive, and user-friendly web applications.
              </p>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                I have hands-on experience with <span className="text-gray-200 font-medium">HTML, CSS, JavaScript, Bootstrap, and React</span>. I enjoy turning ideas into real-world projects and continuously improving my skills.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="relative group p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 backdrop-blur-md hover:border-cyan-400/50 hover:shadow-[0_10px_30px_rgba(28,216,210,0.15)] transition-all duration-300"
                >
                  <div className="flex items-center justify-center lg:justify-start gap-3 mb-2">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      {item.label}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.value}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>

                  <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#project"
                className="group px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-[#1cd8d2] via-[#08bf8f] to-[#302b63] hover:opacity-95 hover:scale-105 transition-all duration-300 shadow-[0_10px_25px_rgba(28,216,210,0.35)] flex items-center gap-2"
              >
                <span>View Projects</span>
                <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
              </a>

              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full font-semibold text-gray-200 bg-white/5 border border-white/15 hover:bg-white/10 hover:border-cyan-400/50 hover:text-white hover:scale-105 transition-all duration-300 backdrop-blur-md shadow-lg shadow-black/40"
              >
                Get in Touch
              </a>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;