import React from 'react';
import { RefreshCw, Shield, Key, Monitor, Lock, FileText } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const features = [
  {
    icon: <RefreshCw className="w-8 h-8" />,
    title: "Token Rotation",
    description: "Prevent replay attacks with atomic compare-and-set refresh token rotation.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Two-Factor Authentication (2FA)",
    description: "TOTP-based verification with QR codes and temporary verification tokens.",
    color: "text-green-400",
    bg: "bg-green-400/10",
    border: "border-green-400/20"
  },
  {
    icon: <Key className="w-8 h-8" />,
    title: "API Keys & Access Control",
    description: "Create, rotate, revoke, and scope API keys securely with granular permissions.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20"
  },
  {
    icon: <Monitor className="w-8 h-8" />,
    title: "Session Management",
    description: "Track active sessions, monitor devices, and revoke suspicious access instantly.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20"
  },
  {
    icon: <Lock className="w-8 h-8" />,
    title: "RBAC Roles & Permissions",
    description: "Granular control with role-based access management and custom permission sets.",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/20"
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Audit Logs",
    description: "Complete visibility into authentication events and user actions for compliance.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20"
  }
];

const FeaturesGrid = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 bg-transparent relative overflow-hidden backdrop-blur-sm">
      <div className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Core Features</h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Everything you need for enterprise-grade authentication
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`feature-card p-8 rounded-2xl transition-all duration-300 cursor-pointer border ${feature.border} bg-card hover:bg-white/5 hover:scale-105 hover:shadow-xl group`}
            >
              <div className={`w-16 h-16 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-text-muted leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
