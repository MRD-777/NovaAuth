import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Activity, AlertCircle } from 'lucide-react';

const FeaturesHero = () => {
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
      
      return () => {
        dashboard.removeEventListener('mousemove', handleMouseMove);
        dashboard.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" ref={heroRef}>
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div className="hero-text order-1 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-1/10 text-accent-1 text-xs font-medium mb-6 border border-accent-1/20">
            <span>Enterprise Features</span>
          </div>
          <h1 className="text-5xl lg:text-5xl font-bold mb-6 leading-tight">
            Powerful Authentication Features for{' '}
            <span className="text-gradient">Modern Applications</span>
          </h1>
          <p className="text-text-muted text-مل mb-8 leading-relaxed">
            NovaAuth delivers enterprise-grade authentication tools—secure, scalable, and built for developers.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-accent-1 to-accent-2 text-white font-medium hover:shadow-lg hover:shadow-accent-1/30 transition-all duration-300 hover:scale-105">
            View Documentation
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Right Content - Dashboard Mock (Exact Copy of Hero) */}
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
                <div className="text-2xl font-bold text-white">12,543</div>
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

            {/* API Key Preview */}
            <div className="bg-black/40 p-4 rounded-xl border border-accent-1/20">
              <div className="text-xs text-text-muted mb-2">Production API Key</div>
              <div className="font-mono text-sm text-accent-1 break-all">
                sk_live_***********zx9Y
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-1/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent-2/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesHero;
