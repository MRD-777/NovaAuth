import React from 'react';
import { Check } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const DeepDiveFeature = ({ title, description, benefits, illustration, reverse = false }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 relative">
      {/* Background Glow */}
      <div className={`absolute top-1/2 ${reverse ? 'left-0' : 'right-0'} -translate-y-1/2 w-96 h-96 bg-accent-1/10 rounded-full blur-[100px] -z-10`}></div>

      <div className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className={`grid lg:grid-cols-2 gap-16 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Text Content */}
          <div className={reverse ? 'lg:order-2' : ''}>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">{title}</h2>
            <p className="text-text-muted text-lg mb-8 leading-relaxed">{description}</p>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-accent-1/10 flex items-center justify-center flex-shrink-0 mt-0.5 border border-accent-1/20 group-hover:bg-accent-1/20 transition-colors">
                    <Check className="w-3.5 h-3.5 text-accent-1" />
                  </div>
                  <span className="text-text-primary/90 group-hover:text-white transition-colors">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Illustration */}
          <div className={reverse ? 'lg:order-1' : ''}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-1/10 to-transparent blur-2xl -z-10"></div>
              {illustration}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeepDiveFeature;
