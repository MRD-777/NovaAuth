import React, { useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, ShieldAlert } from 'lucide-react';
import gsap from 'gsap';
import ParticleBackground from '../components/home/ParticleBackground';

const NotFoundPage = () => {
  const glitchRef = useRef(null);
  const traceId = useMemo(() => Math.random().toString(36).substring(7).toUpperCase(), []);

  useEffect(() => {
    // Entrance Animation
    gsap.fromTo(".fade-up",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power4.out", delay: 0.5 }
    );

    // Aggressive Glitch Animation Loop
    const glitchEl = glitchRef.current;
    if (!glitchEl) return;

    const layers = glitchEl.querySelectorAll('.glitch-layer');
    
    const glitchTimeline = gsap.timeline({ repeat: -1, repeatDelay: 2 });

    // Helper to generate random glitch parameters
    const randomGlitch = () => {
      const tl = gsap.timeline();
      
      // Rapid fire glitching
      for (let i = 0; i < 5; i++) {
        tl.to(layers, {
          x: () => (Math.random() - 0.5) * 20,
          y: () => (Math.random() - 0.5) * 20,
          skewX: () => (Math.random() - 0.5) * 20,
          opacity: 0.8,
          duration: 0.05,
          ease: "none",
          onStart: () => {
            gsap.set(layers[0], { clipPath: `inset(${Math.random() * 0}% 0 ${Math.random() * 80}% 0)` });
            gsap.set(layers[1], { clipPath: `inset(${Math.random() * 80}% 0 ${Math.random() * 80}% 0)` });
          }
        });
      }
      
      // Reset
      tl.to(layers, { x: 0, y: 0, skewX: 0, opacity: 0, duration: 0.05 });
      return tl;
    };

    glitchTimeline.add(randomGlitch());

    // Hover Interaction: Pause Glitch & Stabilize
    const handleMouseEnter = () => {
      glitchTimeline.pause();
      gsap.to(layers, { opacity: 0, duration: 0.2 });
      gsap.to(".main-text", { 
        textShadow: "0 0 40px rgba(74,184,255,0.8), 0 0 80px rgba(74,184,255,0.4)", 
        color: "#ffffff",
        scale: 1.05,
        duration: 0.3 
      });
    };

    const handleMouseLeave = () => {
      glitchTimeline.resume();
      gsap.to(".main-text", { 
        textShadow: "none", 
        color: "white",
        scale: 1,
        duration: 0.3 
      });
    };

    glitchEl.addEventListener('mouseenter', handleMouseEnter);
    glitchEl.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      glitchTimeline.kill();
      if (glitchEl) {
        glitchEl.removeEventListener('mouseenter', handleMouseEnter);
        glitchEl.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0F14] text-white relative overflow-hidden flex flex-col items-center justify-center selection:bg-accent-1/30 selection:text-white">
      <ParticleBackground />
      
      {/* Ambient Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent-1/5 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent-2/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        
        {/* Massive Glitch 404 Container */}
        <div ref={glitchRef} className="relative mb-12 cursor-pointer select-none group perspective-1000">
          <h1 className="main-text text-[180px] md:text-[300px] font-black leading-none tracking-tighter text-white transition-colors duration-300 relative z-10 mix-blend-screen">
            404
          </h1>
          
          {/* GSAP Glitch Layers */}
          <h1 className="glitch-layer absolute inset-0 text-[180px] md:text-[300px] font-black leading-none tracking-tighter text-accent-1 opacity-0 z-0 mix-blend-screen pointer-events-none">
            404
          </h1>
          <h1 className="glitch-layer absolute inset-0 text-[180px] md:text-[300px] font-black leading-none tracking-tighter text-red-500 opacity-0 z-0 mix-blend-screen pointer-events-none">
            404
          </h1>
        </div>

        <div className="max-w-xl mx-auto space-y-8">
          <div className="fade-up flex items-center justify-center gap-3">
            <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse" />
            <span className="text-red-400 font-mono tracking-widest uppercase text-sm font-bold">Critical Error</span>
          </div>

          <h2 className="fade-up text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
            System Failure
          </h2>

          <p className="fade-up text-text-muted text-lg leading-relaxed">
            The requested trajectory is invalid. Our navigation systems cannot locate this sector in the known universe.
          </p>

          {/* Actions */}
          <div className="fade-up flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link 
              to="/" 
              className="w-full sm:w-auto px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-accent-1 hover:text-white transition-all hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Return Home
            </Link>
            
            <button 
              onClick={() => window.history.back()}
              className="w-full sm:w-auto px-10 py-4 bg-white/5 text-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-all hover:scale-105 flex items-center justify-center gap-2 backdrop-blur-md"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="fade-up mt-20 flex items-center gap-3 text-xs text-text-muted opacity-40 font-mono uppercase tracking-[0.2em]">
          <span>Error: 404_NOT_FOUND</span>
          <span className="w-1 h-1 rounded-full bg-white/50"></span>
          <span>Trace ID: {traceId}</span>
        </div>

      </div>
    </div>
  );
};

export default NotFoundPage;
