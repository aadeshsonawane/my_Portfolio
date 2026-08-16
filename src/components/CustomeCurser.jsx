import React, { useState, useEffect, useRef } from "react";

const CustomeCurser = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorRef = useRef(null);
  const canvasRef = useRef(null);

  // Position tracking refs for 60fps smooth animation
  const mousePos = useRef({ x: -100, y: -100 });
  const rocketPos = useRef({ x: -100, y: -100 });
  const rocketAngle = useRef(0);
  const particles = useRef([]);
  const animFrameId = useRef(null);

  useEffect(() => {
    // Only run on devices that support hover (desktop mouse)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Generate rocket exhaust thruster particles
      if (canvasRef.current) {
        for (let i = 0; i < 2; i++) {
          particles.current.push({
            x: rocketPos.current.x,
            y: rocketPos.current.y,
            vx: (Math.random() - 0.5) * 1.5 - Math.sin((rocketAngle.current * Math.PI) / 180) * (Math.random() * 2 + 1),
            vy: (Math.random() - 0.5) * 1.5 + Math.cos((rocketAngle.current * Math.PI) / 180) * (Math.random() * 2 + 1),
            radius: Math.random() * 3 + 1.5,
            alpha: 0.9,
            color: Math.random() > 0.4 ? "rgba(28, 216, 210, " : "rgba(251, 146, 60, ",
          });
        }
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Detect clickable elements for hover states
    const handleElementHover = (e) => {
      const target = e.target;
      const isClickable =
        target.closest("button") ||
        target.closest("a") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest("[role='button']") ||
        window.getComputedStyle(target).cursor === "pointer";

      setIsHovered(!!isClickable);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleElementHover);

    // Canvas resize
    const resizeCanvas = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Continuous Animation Loop (Smooth Lerp + Exhaust Particles)
    const animate = () => {
      // Smooth linear interpolation (Lerp)
      const dx = mousePos.current.x - rocketPos.current.x;
      const dy = mousePos.current.y - rocketPos.current.y;
      const distance = Math.hypot(dx, dy);

      rocketPos.current.x += dx * 0.22;
      rocketPos.current.y += dy * 0.22;

      // Update rocket flight angle when moving
      if (distance > 1.5) {
        const targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        // Smooth rotation
        let angleDiff = targetAngle - rocketAngle.current;
        while (angleDiff < -180) angleDiff += 360;
        while (angleDiff > 180) angleDiff -= 360;
        rocketAngle.current += angleDiff * 0.25;
      }

      // Update Cursor Element Position & Rotation
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${rocketPos.current.x}px, ${rocketPos.current.y}px, 0) translate(-50%, -50%) rotate(${rocketAngle.current}deg) scale(${isClicked ? 0.85 : isHovered ? 1.3 : 1})`;
      }

      // Draw exhaust smoke & flame particles on canvas
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

        for (let i = particles.current.length - 1; i >= 0; i--) {
          const p = particles.current[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= 0.035;
          p.radius *= 0.96;

          if (p.alpha <= 0 || p.radius <= 0.2) {
            particles.current.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${p.alpha})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = `${p.color}0.8)`;
          ctx.fill();
        }
      }

      animFrameId.current = requestAnimationFrame(animate);
    };

    animFrameId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleElementHover);
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animFrameId.current);
    };
  }, [isVisible, isHovered, isClicked]);

  return (
    <>
      {/* Particle Canvas for Rocket Exhaust Thruster Trail */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[99998] w-full h-full"
      />

      {/* Main Flying Rocket Cursor */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-[99999] transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{ willChange: "transform" }}
      >
        {/* Glow halo behind rocket */}
        <div
          className={`absolute -inset-2 rounded-full blur-md transition-all duration-300 ${
            isHovered
              ? "bg-gradient-to-tr from-cyan-400 to-emerald-400 opacity-90 scale-125 animate-pulse"
              : "bg-cyan-500/30 opacity-60"
          }`}
        />

        {/* Futuristic Space Rocket SVG */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative drop-shadow-[0_4px_12px_rgba(28,216,210,0.6)]"
        >
          {/* Jet Thruster Flame (Orange/Yellow/Cyan gradient) */}
          <path
            d="M18 28 C16 33, 17 35, 18 36 C19 35, 20 33, 18 28 Z"
            fill="url(#flameGradient)"
            className="animate-pulse"
          />

          {/* Rocket Left Wing */}
          <path
            d="M13 21 L7 25 C6.5 25.5 7.5 27 8.5 26.5 L13 24 Z"
            fill="#08bf8f"
            stroke="#1cd8d2"
            strokeWidth="0.8"
          />

          {/* Rocket Right Wing */}
          <path
            d="M23 21 L29 25 C29.5 25.5 28.5 27 27.5 26.5 L23 24 Z"
            fill="#08bf8f"
            stroke="#1cd8d2"
            strokeWidth="0.8"
          />

          {/* Rocket Main Hull / Body */}
          <path
            d="M18 2 C13 9 13 22 14 26 L22 26 C23 22 23 9 18 2 Z"
            fill="url(#hullGradient)"
            stroke="#1cd8d2"
            strokeWidth="1.2"
          />

          {/* Rocket Cockpit Window (Glowing Cyan Glass) */}
          <circle
            cx="18"
            cy="12"
            r="3"
            fill="#1cd8d2"
            stroke="#ffffff"
            strokeWidth="0.9"
            className="shadow-sm"
          />

          {/* Speed Accent Stripe */}
          <path
            d="M16.5 19 L19.5 19 L18.5 23 L17.5 23 Z"
            fill="#00bf8f"
            opacity="0.9"
          />

          {/* SVG Gradients */}
          <defs>
            <linearGradient id="hullGradient" x1="13" y1="2" x2="23" y2="26" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ffffff" />
              <stop offset="0.6" stopColor="#e2e8f0" />
              <stop offset="1" stopColor="#0f172a" />
            </linearGradient>

            <linearGradient id="flameGradient" x1="18" y1="28" x2="18" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fb923c" />
              <stop offset="0.5" stopColor="#f59e0b" />
              <stop offset="1" stopColor="#1cd8d2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
};

export default CustomeCurser;