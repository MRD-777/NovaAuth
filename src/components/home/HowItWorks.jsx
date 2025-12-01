import React, { useEffect, useRef } from 'react';
import { UserPlus, Code, ShieldAlert, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: <UserPlus className="w-6 h-6" />,
    title: "Create Account",
    desc: "Sign up in seconds and create your first workspace.",
    sub: "Get your API keys immediately.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20"
  },
  {
    icon: <Code className="w-6 h-6" />,
    title: "Integrate SDK",
    desc: "Add our lightweight SDK to your project with one line of code.",
    sub: "npm install @nova-auth/client",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20"
  },
  {
    icon: <ShieldAlert className="w-6 h-6" />,
    title: "Secure & Monitor",
    desc: "Your app is now secured. Monitor sessions and users in real-time.",
    sub: "Full RBAC and audit logs included.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20"
  }
];

const HowItWorks = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the central line with smoother scrub
      gsap.fromTo(lineRef.current, 
        { height: "0%" },
        { 
          height: "100%", 
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top center+=100", // Start a bit later
            end: "bottom center",
            scrub: 1.5 // Smoother scrubbing
          }
        }
      );

      // Animate steps with 3D effect
      const stepElements = document.querySelectorAll('.timeline-step');
      stepElements.forEach((step, index) => {
        const isEven = index % 2 === 0;
        const xOffset = isEven ? -100 : 100;
        
        gsap.fromTo(step,
          { 
            opacity: 0, 
            x: xOffset,
            scale: 0.9,
            filter: "blur(10px)"
          },
          { 
            opacity: 1, 
            x: 0, 
            scale: 1,
            filter: "blur(0px)",
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: step,
              start: "top 85%", // Trigger earlier
              end: "top 30%",
              toggleActions: "play none none reverse",
              scrub: 1 // Link to scroll for direct control
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-1/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
            <CheckCircle className="w-4 h-4 text-accent-1" />
            <span className="text-sm font-medium text-white">Simple Integration</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
            How It Works
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Get up and running with enterprise-grade authentication in less than 5 minutes.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-white/5 -translate-x-1/2">
            <div ref={lineRef} className="w-full bg-gradient-to-b from-accent-1 via-purple-500 to-emerald-500 shadow-[0_0_20px_rgba(74,184,255,0.6)] rounded-full"></div>
          </div>

          <div className="space-y-24 md:space-y-32">
            {steps.map((step, index) => (
              <div key={index} className={`timeline-step opacity-0 relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} gap-8 md:gap-0`}>
                
                {/* Content Card */}
                <div className="w-full md:w-1/2 pl-12 md:px-8">
                  <div className={`p-8 rounded-2xl border ${step.border} bg-[#131820]/80 backdrop-blur-md hover:bg-[#1A2029] transition-all duration-500 group hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] relative overflow-hidden`}>
                    <div className={`absolute top-0 left-0 w-1 h-full ${step.bg.replace('/10', '')} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                    
                    <div className={`w-14 h-14 rounded-2xl ${step.bg} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                      <div className={step.color}>{step.icon}</div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent-1 transition-colors">{step.title}</h3>
                    <p className="text-text-muted mb-6 leading-relaxed">{step.desc}</p>
                    
                    <div className="px-4 py-2 rounded-lg bg-black/40 border border-white/5 inline-block group-hover:border-white/10 transition-colors">
                      <code className={`text-xs font-mono ${step.color}`}>{step.sub}</code>
                    </div>
                  </div>
                </div>

                {/* Center Point */}
                <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0B0F14] border-4 border-[#1A2029] flex items-center justify-center z-10 shadow-2xl">
                  <div className={`w-4 h-4 rounded-full ${step.bg.replace('/10', '')} shadow-[0_0_15px_currentColor] ${step.color} animate-pulse`}></div>
                </div>

                {/* Empty Space for layout balance */}
                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
