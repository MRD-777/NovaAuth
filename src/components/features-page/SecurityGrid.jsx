import React from 'react';
import { Cookie, Zap, Lock, Shield, RefreshCw, Globe } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const securityFeatures = [
  {
    icon: <Cookie className="w-6 h-6" />,
    title: "HTTP-only Cookies",
    description: "Secure token storage immune to XSS attacks"
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Rate Limiting",
    description: "API throttling and brute-force protection"
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "Account Lockouts",
    description: "Automatic lockout after failed attempts"
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Encryption & Hashing",
    description: "bcrypt password hashing with salt rounds"
  },
  {
    icon: <RefreshCw className="w-6 h-6" />,
    title: "Token Replay Prevention",
    description: "Compare-and-set atomic token rotation"
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Strict CORS + CSP",
    description: "Cross-origin security headers enforced"
  }
];

const SecurityGrid = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 relative">
      <div className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Security is Not an Add-On</h2>
          <p className="text-text-muted text-xl">It's the core of NovaAuth.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {securityFeatures.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-white/10 bg-card hover:bg-white/5 hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer text-center"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-accent-1/10 flex items-center justify-center text-accent-1 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecurityGrid;
