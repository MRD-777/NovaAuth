import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, FileText, Activity, Users, AlertCircle } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef(null);
  const dashboardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from('.hero-text > *', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      })
      .from(dashboardRef.current, {
        x: 30,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.6');

      // 3D Tilt Effect for Dashboard
      const dashboard = dashboardRef.current;
      const handleMouseMove = (e) => {
        const { left, top, width, height } = dashboard.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;

        gsap.to(dashboard, {
          rotationY: x * 10,
          rotationX: -y * 10,
          transformPerspective: 1000,
          ease: 'power1.out',
          duration: 0.5
        });
      };

      const handleMouseLeave = () => {
        gsap.to(dashboard, {
          rotationY: 0,
          rotationX: 0,
          ease: 'power1.out',
          duration: 0.5
        });
      };

      dashboard.addEventListener('mousemove', handleMouseMove);
      dashboard.addEventListener('mouseleave', handleMouseLeave);
      
      // Cleanup event listeners manually since they are added to a DOM element
      return () => {
        dashboard.removeEventListener('mousemove', handleMouseMove);
        dashboard.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, heroRef); // Scope to heroRef

    return () => ctx.revert(); // Cleanup GSAP context
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" ref={heroRef}>
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Right Content - Dashboard Mock */}
        <div className="relative order-2 lg:order-2" ref={dashboardRef}>
          {/* Main Card */}
          <div className="glass-card p-6 rounded-card w-full max-w-lg mx-auto relative z-10 shadow-2xl bg-white/5 backdrop-blur-md border border-white/10">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-xs text-text-muted">NovaAuth Dashboard</div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 mb-2 text-text-muted text-xs">
                  <Activity className="w-3 h-3 text-accent-1" /> Active Sessions
                </div>
                <div className="text-2xl font-bold text-white">1,248</div>
                <div className="w-full h-1 bg-white/10 mt-2 rounded-full overflow-hidden">
                  <div className="h-full bg-accent-1 w-3/4"></div>
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 mb-2 text-text-muted text-xs">
                  <AlertCircle className="w-3 h-3 text-red-400" /> Errors (24h)
                </div>
                <div className="text-2xl font-bold text-white">0.02%</div>
                <div className="w-full h-1 bg-white/10 mt-2 rounded-full overflow-hidden">
                  <div className="h-full bg-red-400 w-[2%]"></div>
                </div>
              </div>
            </div>

            {/* Chart Area (Mock) */}
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 h-32 flex items-end justify-between gap-1">
              {[40, 60, 45, 70, 50, 80, 65, 85, 75, 90, 60, 95].map((h, i) => (
                <div key={i} className="w-full bg-accent-1/20 hover:bg-accent-1/50 transition-colors rounded-t-sm" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute -top-6 -right-6 glass p-3 rounded-xl animate-bounce shadow-lg z-20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <Users className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <div className="text-xs text-text-muted">New Users</div>
                <div className="text-sm font-bold text-white">+128</div>
              </div>
            </div>
          </div>

          {/* Glow Effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent-1/20 blur-[100px] -z-10 rounded-full pointer-events-none"></div>
        </div>
        
        {/* Left Content */}
        <div className="hero-text text-left order-1 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-accent-1/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-accent-1 animate-pulse"></span>
            <span className="text-xs font-medium text-accent-1 uppercase tracking-wider">Secure · Fast · Scalable</span>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
            Enterprise Auth <br />
            <span className="text-accent-1">for Modern Devs.</span>
          </h1>
          
          <p className="text-lg text-text-muted mb-8 max-w-xl">
            A complete authentication platform for developers: OTP, session management, RBAC, API keys, and token rotation.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-3 bg-accent-1 text-background font-bold rounded-button hover:bg-accent-2 transition-all shadow-[0_0_20px_rgba(74,184,255,0.4)] hover:shadow-[0_0_30px_rgba(74,184,255,0.6)] flex items-center gap-2">
              <span>Start for Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="group px-6 py-3 bg-transparent border border-accent-1/30 text-accent-1 font-medium rounded-button hover:bg-accent-1/10 transition-all flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>View Docs</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
