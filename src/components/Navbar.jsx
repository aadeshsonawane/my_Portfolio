import OverLayMenu from "./OverlayMenu";
import { useEffect, useRef, useState } from "react";
import { BsRocket } from "react-icons/bs";
import { FaAccusoft } from "react-icons/fa";

const Navbar = () => {

const [menuOpen, setMenuOpen] = useState(false);
const [visible, setVisible] = useState(true);
const [forceVisible, setForceVisible] = useState(false);

const LastScrollY = useRef(0);
const TimerId = useRef(null)

useEffect(() => {
  const homeSection = document.querySelector("#home");
  const observer = new IntersectionObserver(([entry]) => {
    
    if (entry.isIntersecting){
      setForceVisible(true);
      setVisible(true);
      if (TimerId.current) clearTimeout(TimerId.current);
    }
    else {
      setForceVisible(false);
    }

  }, { threshold: 0.1,})

  if (homeSection) observer.observe(homeSection);
  return () => {
    if (homeSection) observer.disconnect();
  }
}, []);

useEffect(() => {
  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY <= 100 || forceVisible) {
      setVisible(true);
      if (TimerId.current) clearTimeout(TimerId.current);
      LastScrollY.current = currentScrollY;
      return;
    }

    if (currentScrollY > LastScrollY.current) {
      setVisible(false);
    } else {
      setVisible(true);
    } 
    if(TimerId.current) clearTimeout(TimerId.current);
    TimerId.current = setTimeout(() => {
      if (window.scrollY > 100) {
        setVisible(false);
      }
    }, 2000);
      LastScrollY.current = currentScrollY;
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
    if (TimerId.current) clearTimeout(TimerId.current);
  };
}, [forceVisible]);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${visible ? "translate-y-0": "-translate-y-full"}`}>

      <div className="flex items-center space-x-2">
        <FaAccusoft className="w-10 h-10 text-white font-bold" />
        <div className="text-2xl font-bold text-white hidden sm:block">Aadesh</div>
      </div>
        <div className="block lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <button 
          className="text-white text-3xl focus:outline-none cursor-pointer"
          onClick={() => setMenuOpen(true)}>
            <BsRocket />
          </button>
        </div>

        <div className="hidden lg:block">
          <a href="#contact"
          className="bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 text-white  px-6 py-2 border border-purple-500 rounded-full ">
            Reach Out
          </a>
        </div>
      </nav>


      <OverLayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)}/>
    </>
  );
};

export default Navbar;