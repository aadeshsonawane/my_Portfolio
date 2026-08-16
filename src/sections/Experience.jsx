import React from "react";
import { motion } from "framer-motion";
import { 
  FaBriefcase, 
  FaCalendarAlt, 
  FaMapMarkerAlt, 
  FaBuilding,
  FaInfoCircle,
  FaExternalLinkAlt
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "Full Stack Developer",
      company: "Webledger",
      website: "https://webledger.ai/",
      location: "Surat, Gujarath, India",
      period: "May 2026 – Present",
      isCurrent: true,
      badgeText: "Currently Working",
      aboutCompany:
        "AI-driven SaaS platform providing intelligent accounting, financial automation, smart office management, and business productivity software solutions.",
      techStack: [
        "Vue.js",
        "Anonis.js",
        "MongoDB",
        "Tailwind CSS",
        "REST APIs",
        "Git & GitHub",
      ],
    },
    {
      id: 2,
      role: "Web Development Intern – Full Stack",
      company: "Scalefull Technologies LLP",
      website: "https://scalefull.com/",
      location: "Wakad / Hinjewadi, Pune, India",
      period: "Nov 2025 – May 2026 (6 Months)",
      isCurrent: false,
      badgeText: "6 Months Internship",
      aboutCompany:
        "Software development and IT consultancy firm specializing in custom web applications, scalable full-stack products, and digital business solutions.",
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "MySQL",
        "Sequelize ORM",
        "Git & GitHub",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="relative w-full min-h-screen py-24 px-4 sm:px-6 lg:px-12 bg-black text-white flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-cyan-500/15 via-purple-600/15 to-emerald-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-cyan-400 text-xs sm:text-sm font-medium mb-4">
          <HiSparkles className="animate-pulse text-cyan-300" />
          <span>Career Journey</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Work <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-500 bg-clip-text text-transparent">Experience</span>
        </h2>
        <p className="mt-4 text-gray-400 text-sm sm:text-base">
          Companies I have worked with and their core domains.
        </p>
      </motion.div>

      {/* Timeline Container */}
      <div className="w-full max-w-4xl mx-auto relative">
        {/* Connected Vertical Timeline Line */}
        <div className="absolute left-4 sm:left-8 top-6 bottom-6 w-0.5 sm:w-1 bg-gradient-to-b from-cyan-400 via-purple-500 to-emerald-500/30 rounded-full" />

        <div className="space-y-8 sm:space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="relative flex items-start gap-6 sm:gap-10 group"
            >
              {/* Timeline Node Dot */}
              <div className="relative z-10 flex-shrink-0 mt-2 sm:mt-1">
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    exp.isCurrent
                      ? "bg-[#0b1329] border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.6)]"
                      : "bg-[#0b1329] border-cyan-400/60 group-hover:border-cyan-300 shadow-[0_0_15px_rgba(28,216,210,0.3)]"
                  }`}
                >
                  {exp.isCurrent ? (
                    <span className="relative flex h-3 w-3 sm:h-3.5 sm:w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 sm:h-3.5 sm:w-3.5 bg-emerald-500"></span>
                    </span>
                  ) : (
                    <FaBuilding className="text-cyan-400 text-xs sm:text-sm" />
                  )}
                </div>
              </div>

              {/* Card Container */}
              <div className="flex-1 rounded-3xl p-1 bg-gradient-to-b from-white/15 via-white/5 to-white/0 backdrop-blur-xl border border-white/10 hover:border-cyan-500/40 transition-all duration-500 shadow-2xl hover:shadow-[0_20px_45px_rgba(28,216,210,0.12)] hover:-translate-y-1">
                <div className="rounded-[22px] bg-gradient-to-b from-[#0e1322]/95 to-[#070a13]/95 p-6 sm:p-8">
                  {/* Header: Role & Company */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
                    <div>
                      <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                        <h3 className="text-lg sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {exp.role}
                        </h3>
                        {exp.isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                            {exp.badgeText}
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-medium">
                            {exp.badgeText}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm sm:text-base">
                          <FaBriefcase className="text-sm" />
                          <span>{exp.company}</span>
                        </div>
                        {exp.website && exp.website !== "#" && (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-cyan-300 transition-colors px-2 py-0.5 rounded-md bg-white/5 border border-white/10"
                            title={`Visit ${exp.company}`}
                          >
                            <span>Website</span>
                            <FaExternalLinkAlt className="text-[10px]" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Period & Location */}
                    <div className="flex flex-col sm:items-start md:items-end gap-1 text-xs sm:text-sm text-gray-400">
                      <div className="flex items-center gap-2 font-medium">
                        <FaCalendarAlt className={exp.isCurrent ? "text-emerald-400" : "text-cyan-400"} />
                        <span className={exp.isCurrent ? "text-emerald-300 font-semibold" : "text-gray-300"}>
                          {exp.period}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-purple-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* What Company Does (Company Overview) */}
                  <div className="mb-6 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-2">
                      <FaInfoCircle className="text-sm" /> About Company & Domain
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                      {exp.aboutCompany}
                    </p>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2.5">
                      Core Stack & Technologies
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.techStack.map((tech, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-lg bg-white/[0.05] border border-white/10 text-gray-300 group-hover:border-cyan-500/20 group-hover:text-cyan-200 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
