import { useState , useEffect } from "react";
import {FiX} from "react-icons/fi";
import { AnimatePresence , motion } from "framer-motion";

export default function OverlayMenu ({isOpen , onClose}) {

    const isMobail = typeof window !== "undefined" && window.innerWidth < 1824;
    const origin = isMobail ? "95% 8%" : "50% 8%";

    return(
        <AnimatePresence>
            {isOpen && (
                <motion.div className="fixed inset-0 flex items-center justify-center z-50"
                initial={{clipPath: `circle(5% at ${origin})`}}
                animate={{clipPath: `circle(140% at ${origin})`}}
                exit={{clipPath: `circle(5% at ${origin})`}}
                transition={{duration: 0.8 , ease: [0.4 , 0 , 0.2 , 1]}}
                style={{backgroundColor: "rgba(15, 23, 43, 0.95)"}}
                >
                  
                  <button onClick={onClose} className="absolute top-6 right-6 text-white text-3xl"aria-label="Close Menu">
                    <FiX/>
                  </button>
                    <ul className="space-y-6 text-center">
                      {[
                        "Home","About","Skills","Experience","Projects","Contact",
                      ].map((item, index)=>(
                        <motion.li
                        key={item}
                        initial={{opacity:0, y:20}}
                        animate={{opacity:1, y:0}}
                        transition={{delay:index*0.1}}
                        // className="text-4xl text-white hover:text-pur"
                        >
                          <a href={`#${item.toLowerCase()}`} onClick={onClose} className="text-4xl text-white hover:text-purple-100 transition-colors duration-300 hover:scale-110 font-semibold">{item}</a>
                        </motion.li>
                      ))}

                    </ul>
                </motion.div>
            )}
        </AnimatePresence>
    )
}