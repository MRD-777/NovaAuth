import React from 'react';
import { RefreshCw, Mail, Monitor, ShieldCheck, FileText, Lock } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const features = [
  {
    id: 'rotation',
    icon: <RefreshCw className="w-6 h-6" />,
    title: "Token Rotation",
    desc: "Automatically rotate refresh tokens to prevent reuse and enhance security.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20"
  },
  {
    id: 'otp',
    icon: <Mail className="w-6 h-6" />,
    title: "Email OTP",
    desc: "Passwordless authentication made easy. Send one-time passwords to user emails.",
    color: "text-green-400",
    bg: "bg-green-400/10",
    border: "border-green-400/20"
  },
  {
    id: 'password-reset',
    icon: <Lock className="w-6 h-6" />,
    title: "Password Reset",
    desc: "Secure password recovery flow with email verification and token expiration.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20"
  },
  {
    id: 'sessions',
    icon: <Monitor className="w-6 h-6" />,
    title: "Session Monitoring",
    desc: "Real-time visibility into active user sessions. Revoke suspicious sessions instantly.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20"
  },
  {
    id: 'rbac',
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "RBAC & Permissions",
    desc: "Define roles and permissions with ease. Control who can access what resource.",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/20"
  },
  {
    id: 'audit',
    icon: <FileText className="w-6 h-6" />,
    title: "Audit Logs",
    desc: "Comprehensive logs for every authentication event for compliance and debugging.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20"
  }
];

const Features = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 bg-transparent relative overflow-hidden backdrop-blur-sm">
      <div className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16 gsap-reveal">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Powerful Features</h2>
          <p className="text-text-muted text-lg">Everything you need for enterprise-grade authentication</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature) => (
            <div 
              key={feature.id}
              className={`feature-card gsap-reveal p-8 rounded-2xl transition-all duration-300 cursor-pointer border ${feature.border} bg-card hover:bg-white/5 hover:scale-105 hover:shadow-xl group`}
            >
              <div className={`w-16 h-16 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {React.cloneElement(feature.icon, { className: "w-8 h-8" })}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-text-muted leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
