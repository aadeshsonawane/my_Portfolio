import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState, useEffect } from "react";
import { IoRocketOutline } from "react-icons/io5";

const IntroAnimation = ({ onFinish }) => {
  const greetings = useMemo(
    () => [
      { text: "Hello" },
      { text: "नमस्ते" },
      { text: "Bonjour" },
      { text: "How are you?" },
      { text: "Welcome to My Universe" },
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 400);
      return () => clearTimeout(timer);
    } else {
      setIsFinishing(true);
      const timer = setTimeout(() => {
        setVisible(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [index, greetings.length]);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black text-white overflow-hidden select-none"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Subtle Ambient Backlight */}
          <div className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-cyan-500/15 to-teal-500/10 blur-[120px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
            
            {/* Minimal Rocket Indicator */}
            <motion.div
              className="mb-4 flex items-center justify-center"
              animate={
                isFinishing
                  ? { y: -60, opacity: 0, scale: 1.2 }
                  : { y: [0, -4, 0] }
              }
              transition={
                isFinishing
                  ? { duration: 0.5, ease: "easeIn" }
                  : { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <div className="p-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-[0_0_15px_rgba(28,216,210,0.2)]">
                <IoRocketOutline className="text-xl text-cyan-400 transform -rotate-45" />
              </div>
            </motion.div>

            {/* Clean Animated Greeting Text */}
            <div className="h-16 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight flex items-center gap-3 text-center"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(28,216,210,0.8)]"></span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-cyan-300">
                    {greetings[index].text}
                  </span>
                </motion.h1>
              </AnimatePresence>
            </div>

            {/* Minimal Loading Line */}
            <div className="mt-6 w-36 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 to-[#00bf8f]"
                initial={{ width: "0%" }}
                animate={{ width: `${((index + 1) / greetings.length) * 100}%` }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroAnimation;