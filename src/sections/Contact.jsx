import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { 
  FaEnvelope, 
  FaPhoneAlt, 
  FaPaperPlane, 
  FaCheckCircle,
  FaExclamationTriangle 
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import astronautImg from "/contact.png";
import ParticlesBackground from "../components/ParticlesBackground";

const EMAILJS_SERVICE_ID = "service_brldpqc";   
const EMAILJS_TEMPLATE_ID = "template_v41fmi8"; 
const EMAILJS_PUBLIC_KEY = "UxdaZwxID-dxvEPtW";    

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ type: "", text: "" });

    if (EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            to_email: "aadeshsonawane307@gmail.com",
          },
          EMAILJS_PUBLIC_KEY
        );

        setStatusMessage({
          type: "success",
          text: "Thank you! Your message has been sent directly to Aadesh's email.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } catch (error) {
        console.error("EmailJS Error:", error);
        setStatusMessage({
          type: "error",
          text: "Failed to send email. Please use the 'Email Me' button below to send directly.",
        });
      }
    } else {
      setTimeout(() => {
        setStatusMessage({
          type: "success",
          text: "Message received! (Configure your EmailJS keys to receive real inbox emails, or click 'Email Me' to send directly).",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 1000);
    }

    setIsSubmitting(false);
    setTimeout(() => setStatusMessage({ type: "", text: "" }), 6000);
  };

  return (
    <section
      id="contact"
      className="w-full min-h-screen pt-16 pb-20 sm:pt-20 sm:pb-24 bg-black text-white relative flex items-center justify-center overflow-hidden"
    >
      {/* Reusable Common Particles Background */}
      <ParticlesBackground />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-br from-cyan-500/20 via-teal-600/10 to-transparent blur-[130px] animate-pulse"></div>
        <div className="absolute top-10 -right-20 w-[32vw] h-[32vw] max-w-[420px] max-h-[420px] rounded-full bg-gradient-to-bl from-purple-600/20 via-blue-600/10 to-transparent blur-[130px] animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[38vw] h-[38vw] max-w-[480px] max-h-[480px] rounded-full bg-gradient-to-r from-teal-500/20 via-cyan-600/15 to-indigo-900/20 blur-[140px] animate-pulse delay-500"></div>
        <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[38vw] h-[38vw] max-w-[480px] max-h-[480px] rounded-full bg-gradient-to-r from-purple-800/20 via-pink-600/15 to-blue-900/15 blur-[140px] animate-pulse delay-700"></div>
        <div className="absolute -bottom-20 -left-10 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full bg-gradient-to-tr from-emerald-500/20 via-teal-800/10 to-transparent blur-[120px] animate-pulse delay-300"></div>
        <div className="absolute -bottom-24 -right-24 w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-gradient-to-tl from-indigo-600/20 via-purple-700/15 to-cyan-500/10 blur-[130px] animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-2.5"
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(28,216,210,0.2)]">
              <HiSparkles className="text-cyan-400 text-sm animate-spin" style={{ animationDuration: '4s' }} /> Get In Touch
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-2.5"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#08bf8f] to-[#302b63] drop-shadow-md">
              Let's Connect
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto"
          >
            Have a project in mind, want to discuss opportunities, or simply say hello? Send a message or reach out directly!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="p-7 sm:p-10 lg:p-12 rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-cyan-500/30 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_35px_rgba(28,216,210,0.2)] relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-52 h-52 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none"></div>

              {statusMessage.text && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mb-6 p-4 rounded-2xl border flex items-center gap-3 shadow-lg ${
                    statusMessage.type === "error"
                      ? "bg-rose-950/70 border-rose-500/40 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.2)]"
                      : "bg-emerald-950/70 border-emerald-500/40 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                  }`}
                >
                  {statusMessage.type === "error" ? (
                    <FaExclamationTriangle className="text-xl flex-shrink-0 text-rose-400" />
                  ) : (
                    <FaCheckCircle className="text-xl flex-shrink-0 text-emerald-400" />
                  )}
                  <span className="text-sm font-medium">
                    {statusMessage.text}
                  </span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full px-4 sm:px-5 py-3.5 rounded-2xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 sm:px-5 py-3.5 rounded-2xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full px-4 sm:px-5 py-3.5 rounded-2xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your thoughts or project requirements..."
                    className="w-full px-4 sm:px-5 py-3.5 rounded-2xl bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-sm sm:text-base resize-none"
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-[#1cd8d2] via-[#08bf8f] to-[#302b63] hover:opacity-95 hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_10px_25px_rgba(28,216,210,0.35)] flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 text-sm sm:text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <FaPaperPlane className="text-sm" />
                      </>
                    )}
                  </button>

                  <a
                    href="mailto:aadeshsonawane307@gmail.com"
                    className="px-6 py-4 rounded-full font-semibold text-cyan-300 bg-cyan-950/50 border border-cyan-400/40 hover:bg-cyan-900/60 hover:border-cyan-300 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-md flex items-center gap-2 text-sm sm:text-base shadow-[0_0_15px_rgba(28,216,210,0.2)]"
                    title="Send Email Directly"
                  >
                    <FaEnvelope className="text-base text-cyan-400" />
                    <span>Email Me</span>
                  </a>

                  <a
                    href="tel:+918805606015"
                    className="px-6 py-4 rounded-full font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-400/40 hover:bg-emerald-900/60 hover:border-emerald-300 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-md flex items-center gap-2 text-sm sm:text-base shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    title="Open Dialer & Call"
                  >
                    <FaPhoneAlt className="text-base text-emerald-400" />
                    <span>Call Me</span>
                  </a>
                </div>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex items-center justify-center relative -mt-4 lg:-mt-10"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[460px] md:max-w-[540px] lg:max-w-[620px] xl:max-w-[700px] h-[360px] sm:h-[460px] md:h-[540px] lg:h-[620px] xl:h-[680px] flex items-center justify-center select-none">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-orange-500/35 via-cyan-500/30 to-purple-600/35 blur-3xl animate-pulse"></div>

              <motion.img
                src={astronautImg}
                alt="Astronaut Coding"
                animate={{
                  y: [0, -24, 0],
                  rotate: [-2, 2, -2],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 w-full h-full object-contain scale-110 lg:scale-125 drop-shadow-[0_35px_70px_rgba(251,146,60,0.45)]"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;