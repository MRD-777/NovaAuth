import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const FinalCTA = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-32 bg-transparent relative overflow-hidden">
      {/* Animated Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-1/20 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className={`max-w-4xl mx-auto text-center cta-content transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} gsap-reveal`}>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-1/10 text-accent-1 border border-accent-1/20 mb-8">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Start Building Today</span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Secure user access in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-1 to-accent-2">
              minutes, not weeks
            </span>
          </h2>
          
          <p className="text-text-muted text-lg lg:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands of developers building secure authentication with NovaAuth. 
            No credit card required. Start free.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group px-8 py-4 bg-accent-1 text-background font-bold text-lg rounded-xl hover:bg-accent-2 transition-all shadow-[0_0_40px_rgba(74,184,255,0.3)] hover:shadow-[0_0_60px_rgba(74,184,255,0.5)] hover:scale-105 flex items-center gap-3">
              <span>Create Free Account</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-medium text-lg rounded-xl hover:bg-white/10 hover:border-accent-1/30 transition-all">
              View Documentation
            </button>
          </div>

          <p className="text-text-muted text-sm mt-8">
            Free forever for hobby projects · No credit card required
          </p>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 rounded-full bg-accent-1/50 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-3 h-3 rounded-full bg-accent-2/50 animate-pulse delay-100"></div>
      <div className="absolute top-1/2 right-20 w-1 h-1 rounded-full bg-white/50 animate-pulse delay-200"></div>
    </section>
  );
};

export default FinalCTA;
