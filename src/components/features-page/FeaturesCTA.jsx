import React from 'react';
import { ArrowRight } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const FeaturesCTA = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24">
      <div className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="relative overflow-hidden rounded-3xl p-16 text-center border border-white/10 bg-card shadow-2xl">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent-1/10 via-accent-2/10 to-accent-1/10 blur-3xl"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-1/5 via-transparent to-transparent"></div>

          {/* Content */}
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-5xl font-bold mb-6 text-white">
              Start Securing Your Application{' '}
              <span className="text-gradient">in Minutes</span>
            </h2>
            <p className="text-text-muted text-xl mb-8">
              Join thousands of developers building secure authentication with NovaAuth
            </p>
            <button className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-gradient-to-r from-accent-1 to-accent-2 text-white text-lg font-medium hover:shadow-lg hover:shadow-accent-1/30 transition-all duration-300 hover:scale-105" data-answer>
              Get Started for Free
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesCTA;
