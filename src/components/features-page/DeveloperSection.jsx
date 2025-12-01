import React, { useState } from 'react';
import { Code2, BookOpen, Zap } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const codeSamples = {
  nodejs: `// Login with NovaAuth
const { accessToken, refreshToken } = await novaAuth.login({
  email: 'user@example.com',
  password: 'secure_password'
});

// Refresh token rotation
const newTokens = await novaAuth.refresh(refreshToken);`,
  
  javascript: `// React Hook Example
import { useAuth } from '@novaauth/react';

function App() {
  const { login, user } = useAuth();
  
  const handleLogin = async () => {
    await login({ email, password });
  };
  
  return <div>Welcome, {user?.name}!</div>;
}`,
  
  curl: `# Login Request
curl -X POST https://api.novaauth.com/v1/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"user@example.com","password":"secure"}' 

# 2FA Verification
curl -X POST https://api.novaauth.com/v1/auth/verify-2fa \\
  -H "Authorization: Bearer tempToken" \\
  -d '{"code":"123456"}'`
};

const DeveloperSection = () => {
  const [activeTab, setActiveTab] = useState('nodejs');
  const { ref, isVisible } = useScrollAnimation();

  const benefits = [
    { icon: <Code2 className="w-5 h-5" />, text: "Type-safe SDKs for TypeScript" },
    { icon: <BookOpen className="w-5 h-5" />, text: "Comprehensive documentation" },
    { icon: <Zap className="w-5 h-5" />, text: "React hooks & utilities" }
  ];

  return (
    <section ref={ref} className="py-24 relative">
      <div className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Benefits */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-1/10 text-accent-1 text-xs font-medium mb-6 border border-accent-1/20">
              <span>Developer Experience</span>
            </div>
            <h2 className="text-4xl font-bold mb-6">Built for Developers</h2>
            <p className="text-text-muted text-lg mb-8 leading-relaxed">
              Simple APIs, clean integrations, and secure-by-design architecture. We've done the hard work so you don't have to.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-4 p-4 glass-card rounded-xl border border-white/10 hover:border-accent-1/30 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-accent-1/10 flex items-center justify-center text-accent-1 group-hover:scale-110 transition-transform">
                    {benefit.icon}
                  </div>
                  <span className="text-white font-medium">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Code Tabs */}
          <div>
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Tabs */}
              <div className="flex border-b border-white/10 bg-black/20">
                {Object.keys(codeSamples).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setActiveTab(lang)}
                    className={`px-6 py-3 font-medium text-sm transition-all relative ${
                      activeTab === lang
                        ? 'text-white bg-white/5'
                        : 'text-text-muted hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {lang === 'nodejs' ? 'Node.js' : lang === 'javascript' ? 'JavaScript' : 'cURL'}
                    {activeTab === lang && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-1"></div>
                    )}
                  </button>
                ))}
              </div>

              {/* Code Content */}
              <div className="p-6 bg-[#0d1117] min-h-[300px] overflow-x-auto">
                <pre className="font-mono text-sm leading-relaxed">
                  <code key={activeTab} className="text-text-primary animate-fade-in block">
                    {codeSamples[activeTab]}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperSection;
