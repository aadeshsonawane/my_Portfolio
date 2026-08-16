import { useEffect } from "react";
import { useRef } from "react";

export default function ParticlesBackground() {

  const canvasRef = useRef(null)

  useEffect(()=>{
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let particles = [];
    const particleCount = 110;
    const colors = [
      "rgba(255, 255, 255, 0.8)",
      "rgba(28, 216, 210, 0.8)",
      "rgba(251, 146, 60, 0.75)",
      "rgba(168, 85, 247, 0.75)"
    ];

    class Particle{
      constructor(){
        this.x = Math.random()*canvas.width;
        this.y = Math.random()*canvas.height;
        this.radius = Math.random()*2+1;
        this.color = colors[Math.floor(Math.random()*colors.length)];
        this.speedX = (Math.random()-0.5)*0.6;
        this.speedY = (Math.random()-0.5)*0.6;
      }

      draw(){
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2);
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update(){
        this.x += this.speedX;
        this.y += this.speedY;



        if(this.x < 0) this.x = canvas.width;
        if(this.x > canvas.width) this.x = 0;

           if(this.y < 0) this.y = canvas.height;
        if(this.y > canvas.height) this.y = 0;


        this.draw();

      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    function handleResize(){
      if (!canvas) return;
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : null;
      canvas.width = (rect && rect.width) ? rect.width : window.innerWidth;
      canvas.height = (rect && rect.height) ? rect.height : window.innerHeight;
      init();
    }
    handleResize();
    window.addEventListener("resize", handleResize);

    let animationID;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(particle => particle.update());
      animationID = requestAnimationFrame(animate);
    };

    animate();

    return ()=>{
      cancelAnimationFrame(animationID);
      window.removeEventListener("resize", handleResize);
    };

  }, [])

  return(
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
