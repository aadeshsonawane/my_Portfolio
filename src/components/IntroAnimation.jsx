import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState, useEffect } from "react";

const IntroAnimation = ({ onFinish }) => {
  const greeting = useMemo(
    () => [
      "Hello",
      "Hi",
      "Hey",
      "How are you?",
      "Welcome to my portfolio",
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (index < greeting.length - 1) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setVisible(false);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [index, greeting.length]);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black text-white overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <motion.h1
            className="text-white text-3xl sm:text-5xl md:text-6xl font-bold flex items-center gap-3 px-4 text-center"
            key={index}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            {/* <span className="inline-block w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></span> */}
            {greeting[index]}
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroAnimation;