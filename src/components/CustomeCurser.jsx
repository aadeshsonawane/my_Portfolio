
import { useState ,useEffect } from 'react'

const CustomeCurser = () => {

  const [position , setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);



  return (
    <div className='fixed pointer-events-none z-[9999] top-0 left-0' id='cursor' style={{ transform: `translate(${position.x-40}px, ${position.y-40}px)` }}> 
      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 blur-3xl opacity-50 "/>
    </div>

  
  )
}

export default CustomeCurser