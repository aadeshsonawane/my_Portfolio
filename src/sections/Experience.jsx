import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { FaRocket, FaExternalLinkAlt } from "react-icons/fa";

const Experience = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 20,
    restDelta: 0.001,
  });

  const x = useTransform(smoothProgress, [0, 1], ["0%", "-35%"]);
  const rocketX = useTransform(smoothProgress, [0, 1], ["10%", "88%"]);
  const lineWidth = useTransform(smoothProgress, [0, 1], ["15%", "100%"]);

  const experiences = [
    {
      id: 1,
      role: "Full Stack Developer",
      company: "Webledger",
      period: "2026 – Present",
      location: "Surat, Gujarat",
      website: "https://webledger.ai/",
      position: "top",
      description:
        "Building AI-driven SaaS platform for automated accounting, office management, and business financial workflows using modern web technologies.",
    },
    {
      id: 2,
      role: "Web Developer Intern",
      company: "Scalefull Technologies",
      period: "2025 – 2026",
      location: "Pune, Maharashtra",
      website: "https://scalefull.com/",
      position: "bottom",
      description:
        "Developed full-stack web applications with React and Node.js, built secure RESTful APIs, optimized database queries, and collaborated on CI/CD deployments.",
    },
  ];

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative h-[220vh] bg-black text-white select-none"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-12 px-6 sm:px-12 md:px-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
          <div className="absolute -top-24 -left-24 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-br from-purple-600/35 via-indigo-700/20 to-transparent blur-[120px] animate-pulse" />
          <div className="absolute top-8 -right-20 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-gradient-to-bl from-cyan-500/30 via-blue-800/20 to-transparent blur-[120px] animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-gradient-to-r from-purple-800/25 via-blue-800/20 to-indigo-900/25 blur-[140px] animate-pulse delay-500" />
          <div className="absolute -bottom-20 -left-10 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-gradient-to-tr from-teal-500/30 via-blue-800/20 to-transparent blur-[120px] animate-pulse delay-700" />
          <div className="absolute -bottom-20 -right-10 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-tl from-purple-700/35 via-indigo-800/20 to-cyan-500/20 blur-[130px] animate-pulse delay-300" />
        </div>

        <div className="text-center max-w-2xl mx-auto relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#08bf8f] to-[#302b63] drop-shadow-md">
              Work Experience
            </span>
          </h2>
          <p className="mt-2 text-gray-400 text-xs sm:text-sm max-w-xl mx-auto">
            My professional career journey, roles, and company milestones.
          </p>
        </div>

        <div className="relative w-full my-auto flex items-center">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-white/20 w-[160vw]" />

          <motion.div
            style={{ width: lineWidth }}
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)] z-10"
          />

          <motion.div
            style={{ left: rocketX }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 pointer-events-none"
          >
            <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.9)]">
              <FaRocket className="text-xs rotate-45" />
            </div>
          </motion.div>

          <motion.div
            style={{ x }}
            className="flex gap-20 sm:gap-32 items-center pl-12 sm:pl-24 pr-[25vw] relative z-20"
          >
            {experiences.map((exp) => {
              const isTop = exp.position === "top";

              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col items-center flex-shrink-0 w-[300px] sm:w-[360px] md:w-[390px] ${
                    isTop ? "-translate-y-24 sm:-translate-y-28" : "translate-y-24 sm:translate-y-28"
                  }`}
                >
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 z-20 w-4 h-4 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] ${
                      isTop ? "-bottom-24 sm:-bottom-28 translate-y-1/2" : "-top-24 sm:-top-28 -translate-y-1/2"
                    }`}
                  />

                  <div className="w-full rounded-2xl bg-[#0c1322] border border-white/10 p-6 shadow-2xl transition-all duration-300 hover:border-white/25 hover:-translate-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        {exp.role}
                      </h3>
                      {exp.website && (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-white transition-colors p-1"
                          title={`Visit ${exp.company}`}
                        >
                          <FaExternalLinkAlt className="text-xs" />
                        </a>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-gray-400 mt-1 font-medium">
                      {exp.company} | {exp.period}
                    </p>

                    <p className="text-xs sm:text-sm text-gray-300 mt-3.5 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
