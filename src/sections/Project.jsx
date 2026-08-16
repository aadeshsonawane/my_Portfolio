import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaGithub, 
  FaExternalLinkAlt, 
  FaCheckCircle, 
  FaHeartbeat, 
  FaFeatherAlt, 
  FaMusic, 
  FaHandPaper,
  FaChevronLeft,
  FaChevronRight
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { BsPlayCircleFill } from "react-icons/bs";
import ParticlesBackground from "../components/ParticlesBackground";

export const Project = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const projects = [
    {
      id: "virtual-mouse",
      title: "Virtual Mouse",
      subtitle: "AI Hand-Tracking & OS Controller",
      highlight: "AI Vision & Gesture Control",
      icon: <FaHandPaper className="text-xl text-cyan-300" />,
      gradient: "from-cyan-500 via-teal-400 to-emerald-500",
      bgGradient: "from-cyan-950/40 via-teal-950/20 to-black",
      glowColor: "rgba(6,182,212,0.2)",
      badgeColor: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
      demoLink: "https://github.com/aadeshsonawane",
      githubLink: "https://github.com/aadeshsonawane",
      summary:
        "Gesture-controlled virtual mouse using webcam and computer vision to control OS cursor, clicks, and scrolling without hardware.",
      features: [
        "Real-time webcam hand tracking & finger landmark detection via MediaPipe.js.",
        "OS-level mouse control (move, click, scroll) bridged with Socket.io & RobotJS.",
      ],
      tags: ["React", "Node.js", "Socket.io", "MediaPipe.js", "RobotJS"],
    },
    {
      id: "medicare",
      title: "Medicare",
      subtitle: "Doctor Appointment System",
      highlight: "Role-Based Auth (Admin/Doc/User)",
      icon: <FaHeartbeat className="text-xl text-blue-400" />,
      gradient: "from-blue-500 via-indigo-500 to-cyan-400",
      bgGradient: "from-blue-950/40 via-indigo-950/20 to-black",
      glowColor: "rgba(59,130,246,0.2)",
      badgeColor: "bg-blue-500/15 text-blue-300 border-blue-500/30",
      demoLink: "https://doctor-frontend-ebon.vercel.app/",
      githubLink: "https://github.com/aadeshsonawane/doctor_backend",
      summary:
        "Full-stack healthcare management platform for patient appointments, doctor applications, profile management, and image uploads.",
      features: [
        "JWT-based role authentication with Bcrypt password hashing & Multer file uploads.",
        "Redux Toolkit state management, deployed on Vercel (frontend) & Render (backend).",
      ],
      tags: ["React", "Node.js", "Express", "MongoDB", "Redux", "JWT"],
    },
    {
      id: "rhymewrite",
      title: "RhymeWrite App",
      subtitle: "Poem Sharing & Social Reels",
      highlight: "Tinder-Style Poem Reels",
      icon: <FaFeatherAlt className="text-xl text-pink-400" />,
      gradient: "from-pink-500 via-purple-500 to-rose-400",
      bgGradient: "from-pink-950/40 via-purple-950/20 to-black",
      glowColor: "rgba(236,72,153,0.2)",
      badgeColor: "bg-pink-500/15 text-pink-300 border-pink-500/30",
      demoLink: "https://poem-frontend-two.vercel.app/login",
      githubLink: "https://github.com/aadeshsonawane/poem-backend",
      summary:
        "Social poetry platform featuring Tinder-style poem reels swipe, instant appreciation, user feeds, and an admin moderation dashboard.",
      features: [
        "Interactive Tinder-style poem reels with real-time like counters and smooth animations.",
        "Role-based access control (RBAC) with responsive UI built via React & Axios.",
      ],
      tags: ["React.js", "Node.js", "MongoDB", "React Router", "Axios"],
    },
    {
      id: "music-player",
      title: "Harmonic Music Player",
      subtitle: "Web Audio & Playlist Platform",
      highlight: "Dynamic Playlists",
      icon: <FaMusic className="text-xl text-amber-400" />,
      gradient: "from-amber-400 via-orange-500 to-red-500",
      bgGradient: "from-amber-950/40 via-orange-950/20 to-black",
      glowColor: "rgba(245,158,11,0.2)",
      badgeColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      demoLink: "https://mymusicloud.netlify.app/",
      githubLink: "https://github.com/Mr-StrangerCoder/Music-House-.git",
      summary:
        "Browser-based audio streaming interface featuring dynamic playlist rendering, audio controls, progress bar seeking, and track metadata.",
      features: [
        "HTML5 Audio playback engine with play, pause, seek, and volume control.",
        "Active playlist track highlighting with responsive and lightweight UI styling.",
      ],
      tags: ["HTML5 Audio", "CSS3", "JavaScript ES6+", "UI/UX"],
    },
  ];

  const cardsPerPage = 2;
  const totalPages = Math.ceil(projects.length / cardsPerPage);

  const nextPage = () => {
    setDirection(1);
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setDirection(-1);
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const visibleProjects = projects.slice(
    currentPage * cardsPerPage,
    currentPage * cardsPerPage + cardsPerPage
  );

  return (
    <section
      id="projects"
      className="relative w-full pt-10 pb-28 sm:pt-12 sm:pb-32 px-4 sm:px-6 lg:px-12 bg-black text-white overflow-hidden"
    >
      <ParticlesBackground />

      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-24 -left-20 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-br from-cyan-500/30 via-teal-600/15 to-transparent blur-[130px] animate-pulse" />
        <div className="absolute top-1/3 -right-20 w-[32vw] h-[32vw] max-w-[420px] max-h-[420px] rounded-full bg-gradient-to-bl from-pink-600/25 via-purple-700/15 to-transparent blur-[130px] animate-pulse delay-700" />
        <div className="absolute -bottom-20 -left-10 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-gradient-to-tr from-blue-600/20 via-indigo-800/15 to-transparent blur-[130px] animate-pulse delay-1000" />
      </div>

      <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-cyan-400 text-xs font-medium mb-2.5 shadow-[0_0_15px_rgba(28,216,210,0.2)]"
        >
          <HiSparkles className="text-cyan-300" />
          <span>Portfolio Showcase</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#08bf8f] to-[#302b63] drop-shadow-md">
            Featured Projects
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-2 text-gray-400 text-xs sm:text-sm max-w-xl mx-auto"
        >
          Explore my full-stack applications, AI gesture controls, and web platforms.
        </motion.p>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="min-h-[380px] flex items-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentPage}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="w-full grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {visibleProjects.map((project) => (
                <div
                  key={project.id}
                  className="group relative flex flex-col justify-between rounded-2xl p-[1px] bg-gradient-to-b from-white/15 via-white/5 to-white/0 backdrop-blur-xl border border-white/10 transition-all duration-300 hover:-translate-y-1.5"
                  style={{
                    boxShadow: `0 12px 30px ${project.glowColor}`,
                  }}
                >
                  <div
                    className={`relative h-full flex flex-col justify-between rounded-[15px] bg-gradient-to-b ${project.bgGradient} p-5 sm:p-6 overflow-hidden`}
                  >
                    <div className="flex items-center justify-between gap-3 pb-3 mb-3.5 border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${project.badgeColor}`}
                      >
                        <HiSparkles className="text-[10px]" />
                        {project.highlight}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-2.5">
                        <div
                          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform shadow-inner"
                        >
                          {project.icon}
                        </div>

                        <div>
                          <h3
                            className={`text-lg sm:text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${project.gradient} transition-all`}
                          >
                            {project.title}
                          </h3>
                          <p className="text-xs text-gray-400 font-medium">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-300 text-xs sm:text-[13px] leading-relaxed mb-4">
                        {project.summary}
                      </p>

                      <div className="space-y-1.5 mb-4 p-3 rounded-xl bg-black/40 border border-white/5">
                        {project.features.map((feat, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-start gap-2 text-xs text-gray-300 leading-snug"
                          >
                            <FaCheckCircle className="text-emerald-400 text-[11px] mt-0.5 flex-shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-white/[0.06] border border-white/10 text-gray-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold text-xs text-white bg-gradient-to-r ${project.gradient} hover:opacity-95 hover:scale-105 active:scale-95 transition-all shadow-md`}
                        >
                          <BsPlayCircleFill className="text-sm" />
                          <span>Live Demo</span>
                          <FaExternalLinkAlt className="text-[9px]" />
                        </a>

                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-semibold text-xs text-gray-300 bg-white/[0.06] border border-white/10 hover:border-white/25 hover:text-white hover:bg-white/10 transition-all"
                        >
                          <FaGithub className="text-sm" />
                          <span>Source Code</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            onClick={prevPage}
            aria-label="Previous Projects"
            className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/15 text-white hover:text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/15 active:scale-90 transition-all duration-300 flex items-center justify-center shadow-lg cursor-pointer"
          >
            <FaChevronLeft className="text-sm" />
          </button>

          <div className="flex items-center gap-2">
            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentPage ? 1 : -1);
                  setCurrentPage(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentPage === idx
                    ? "w-8 bg-gradient-to-r from-cyan-400 to-teal-300 shadow-[0_0_10px_rgba(28,216,210,0.6)]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to page ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextPage}
            aria-label="Next Projects"
            className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/15 text-white hover:text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/15 active:scale-90 transition-all duration-300 flex items-center justify-center shadow-lg cursor-pointer"
          >
            <FaChevronRight className="text-sm" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Project;
