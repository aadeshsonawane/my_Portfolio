import React from "react";
import { motion } from "framer-motion";
import { 
  FaReact, 
  FaNodeJs, 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaBootstrap, 
  FaGithub, 
  FaGitAlt, 
  FaFigma, 
  FaCode,
  FaVuejs,
  FaPython 
} from "react-icons/fa";
import { 
  SiExpress, 
  SiMongodb, 
  SiTailwindcss, 
  SiTypescript, 
  SiPostman,
  SiC 
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { HiSparkles } from "react-icons/hi";

const Skills = () => {
  const frontendSkills = [
    { name: "React.js", icon: <FaReact className="text-3xl text-cyan-400" />, glow: "from-cyan-500/20 via-cyan-400/10 to-transparent", border: "hover:border-cyan-400/60" },
    { name: "Vue.js", icon: <FaVuejs className="text-3xl text-emerald-400" />, glow: "from-emerald-500/20 via-emerald-400/10 to-transparent", border: "hover:border-emerald-400/60" },
    { name: "JavaScript", icon: <FaJs className="text-3xl text-yellow-400" />, glow: "from-yellow-500/20 via-yellow-400/10 to-transparent", border: "hover:border-yellow-400/60" },
    { name: "Python", icon: <FaPython className="text-3xl text-yellow-400" />, glow: "from-blue-500/20 via-yellow-400/10 to-transparent", border: "hover:border-yellow-400/60" },
    { name: "C Language", icon: <SiC className="text-3xl text-blue-400" />, glow: "from-blue-600/20 via-cyan-400/10 to-transparent", border: "hover:border-blue-400/60" },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-3xl text-teal-400" />, glow: "from-teal-500/20 via-teal-400/10 to-transparent", border: "hover:border-teal-400/60" },
    { name: "TypeScript", icon: <SiTypescript className="text-3xl text-blue-400" />, glow: "from-blue-500/20 via-blue-400/10 to-transparent", border: "hover:border-blue-400/60" },
    { name: "HTML5", icon: <FaHtml5 className="text-3xl text-orange-500" />, glow: "from-orange-500/20 via-orange-400/10 to-transparent", border: "hover:border-orange-500/60" },
    { name: "CSS3", icon: <FaCss3Alt className="text-3xl text-blue-500" />, glow: "from-blue-500/20 via-blue-400/10 to-transparent", border: "hover:border-blue-500/60" },
    { name: "Bootstrap", icon: <FaBootstrap className="text-3xl text-purple-500" />, glow: "from-purple-500/20 via-purple-400/10 to-transparent", border: "hover:border-purple-500/60" },
  ];

  const backendToolsSkills = [
    { name: "Node.js", icon: <FaNodeJs className="text-3xl text-emerald-400" />, glow: "from-emerald-500/20 via-emerald-400/10 to-transparent", border: "hover:border-emerald-400/60" },
    { name: "Express.js", icon: <SiExpress className="text-3xl text-gray-200" />,  glow: "from-gray-300/20 via-gray-400/10 to-transparent", border: "hover:border-gray-300/60" },
    { name: "MongoDB", icon: <SiMongodb className="text-3xl text-green-500" />, glow: "from-green-500/20 via-green-400/10 to-transparent", border: "hover:border-green-500/60" },
    { name: "RESTful APIs", icon: <FaCode className="text-3xl text-cyan-300" />, glow: "from-cyan-500/20 via-teal-400/10 to-transparent", border: "hover:border-cyan-300/60" },
    { name: "Git", icon: <FaGitAlt className="text-3xl text-orange-500" />, glow: "from-orange-500/20 via-orange-400/10 to-transparent", border: "hover:border-orange-500/60" },
    { name: "GitHub", icon: <FaGithub className="text-3xl text-gray-100" />, level: "CI/CD & Repo", glow: "from-white/20 via-gray-400/10 to-transparent", border: "hover:border-white/60" },
    { name: "Figma", icon: <FaFigma className="text-3xl text-pink-500" />, level: "UI/UX Design", glow: "from-pink-500/20 via-pink-400/10 to-transparent", border: "hover:border-pink-500/60" },
    { name: "Postman", icon: <SiPostman className="text-3xl text-orange-400" />, level: "API Testing", glow: "from-orange-500/20 via-orange-400/10 to-transparent", border: "hover:border-orange-400/60" },
    { name: "VS Code", icon: <VscVscode className="text-3xl text-blue-400" />, level: "Development", glow: "from-blue-500/20 via-blue-400/10 to-transparent", border: "hover:border-blue-400/60" },
  ];

  const doubleFrontend = [...frontendSkills, ...frontendSkills];
  const doubleBackend = [...backendToolsSkills, ...backendToolsSkills];

  const renderSkillCard = (skill, index) => (
    <div
      key={`${skill.name}-${index}`}
      className={`group relative flex-shrink-0 w-44 sm:w-52 p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 backdrop-blur-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:-translate-y-1.5 hover:shadow-[0_15px_30px_rgba(0,0,0,0.8)] ${skill.border}`}
    >
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${skill.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
      />

      <div className="relative z-10 flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300 shadow-inner">
          {skill.icon}
        </div>

        <div className="flex flex-col">
          <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
            {skill.name}
          </h4>
          
        </div>
      </div>

      <div className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );

  return (
    <section
      id="skills"
      className="w-full  py-24 bg-black text-white relative flex flex-col justify-center overflow-hidden select-none"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-br from-cyan-500/25 via-teal-600/15 to-transparent blur-[130px] animate-pulse"></div>
        <div className="absolute top-10 -right-20 w-[32vw] h-[32vw] max-w-[420px] max-h-[420px] rounded-full bg-gradient-to-bl from-purple-600/25 via-blue-600/15 to-transparent blur-[130px] animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[38vw] h-[38vw] max-w-[480px] max-h-[480px] rounded-full bg-gradient-to-r from-teal-500/20 via-cyan-600/15 to-indigo-900/20 blur-[140px] animate-pulse delay-500"></div>
        <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[38vw] h-[38vw] max-w-[480px] max-h-[480px] rounded-full bg-gradient-to-r from-purple-800/25 via-pink-600/15 to-blue-900/15 blur-[140px] animate-pulse delay-700"></div>
        <div className="absolute -bottom-20 -left-10 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-gradient-to-tr from-emerald-500/20 via-teal-800/15 to-transparent blur-[120px] animate-pulse delay-300"></div>
        <div className="absolute -bottom-24 -right-24 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-tl from-indigo-600/25 via-purple-700/15 to-cyan-500/10 blur-[130px] animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(28,216,210,0.2)]">
              <HiSparkles className="text-cyan-400 text-sm animate-spin" style={{ animationDuration: '4s' }} /> Tech Stack
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-4xl font-extrabold tracking-tight mb-4"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#08bf8f] to-[#302b63] drop-shadow-md">
              Skills & Technologies
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto"
          >
            A constantly evolving collection of modern tools, libraries, and frameworks I use to craft fast, scalable, and responsive digital products.
          </motion.p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden space-y-6 sm:space-y-8 py-4 marquee-container">
        
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-black via-black/80 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-black via-black/80 to-transparent z-20" />

        <div className="flex overflow-hidden">
          <div className="animate-marquee-forward flex gap-4 sm:gap-6 py-2 px-2">
            {doubleFrontend.map((skill, index) => renderSkillCard(skill, index))}
          </div>
        </div>

        <div className="flex overflow-hidden">
          <div className="animate-marquee-reverse flex gap-4 sm:gap-6 py-2 px-2">
            {doubleBackend.map((skill, index) => renderSkillCard(skill, index))}
          </div>
        </div>

      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 mt-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-medium text-gray-400"
        >
          <span className="px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-400/30 transition-colors">
            10+ Modern Technologies
          </span>
          <span className="px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-teal-400/30 transition-colors">
            Responsive & 3D UI
          </span>
          <span className="px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-purple-400/30 transition-colors">
             Clean & Scalable Architecture
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;