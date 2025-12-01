import React, { useState } from 'react';
import { Check, Copy, Terminal, ChevronRight } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const endpoints = [
  { 
    method: 'POST', 
    path: '/v1/auth/login', 
    desc: 'Authenticate user & get tokens',
    code: `// Login Request
const response = await fetch('https://api.novaauth.com/v1/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'secure_password_123'
  })
});

const { accessToken, refreshToken } = await response.json();`
  },
  { 
    method: 'POST', 
    path: '/v1/auth/refresh', 
    desc: 'Rotate refresh token',
    code: `// Refresh Token Request
const response = await fetch('https://api.novaauth.com/v1/auth/refresh', {
  method: 'POST',
  headers: { 
    'Content-Type': 'application/json',
    'Authorization': \`Bearer \${refreshToken}\`
  }
});

const { accessToken: newAccess } = await response.json();`
  },
  { 
    method: 'POST', 
    path: '/v1/auth/forgot-password', 
    desc: 'Request password reset',
    code: `// Password Reset Request
const response = await fetch('https://api.novaauth.com/v1/auth/forgot-password', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com'
  })
});

const { message } = await response.json();`
  },
  { 
    method: 'GET', 
    path: '/v1/users', 
    desc: 'List users (paginated)',
    code: `// List Users Request
const response = await fetch('https://api.novaauth.com/v1/users?page=1&limit=10', {
  method: 'GET',
  headers: { 
    'Authorization': \`Bearer \${accessToken}\`
  }
});

const { users, total } = await response.json();`
  }
];

const DeveloperApi = () => {
  const [activeEndpoint, setActiveEndpoint] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(endpoints[activeEndpoint].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="api" className="py-24 bg-transparent relative overflow-hidden backdrop-blur-sm">
      <div className={`container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center api-content transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Left: Endpoints List */}
        <div className="gsap-reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-1/10 text-accent-1 text-xs font-medium mb-6 border border-accent-1/20">
            <Terminal className="w-3 h-3" />
            <span>Developer First</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Designed for Developers</h2>
          <p className="text-text-muted text-lg mb-8">
            A RESTful API that feels like second nature. Integrate authentication in minutes with our intuitive endpoints.
          </p>
          
          <div className="space-y-3">
            {endpoints.map((endpoint, i) => (
              <div 
                key={i} 
                onClick={() => setActiveEndpoint(i)}
                className={`group flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                  activeEndpoint === i 
                    ? 'bg-white/5 border-accent-1/30 shadow-lg' 
                    : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/5'
                }`}
              >
                <span className={`px-2.5 py-1 rounded text-xs font-bold w-16 text-center transition-colors ${
                  endpoint.method === 'GET' 
                    ? 'bg-blue-500/20 text-blue-400' 
                    : 'bg-green-500/20 text-green-400'
                }`}>
                  {endpoint.method}
                </span>
                <div className="flex-1">
                  <div className={`font-mono text-sm transition-colors ${activeEndpoint === i ? 'text-white' : 'text-text-muted group-hover:text-white'}`}>
                    {endpoint.path}
                  </div>
                  <div className="text-xs text-text-muted mt-0.5">{endpoint.desc}</div>
                </div>
                <ChevronRight className={`w-4 h-4 text-text-muted transition-transform ${activeEndpoint === i ? 'translate-x-1 text-accent-1' : ''}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Code Block */}
        <div className="relative group w-full max-w-full gsap-reveal">
          <div className="relative bg-[#0d1117] rounded-2xl overflow-hidden border border-white/10 shadow-[#4ab8ff]/5 shadow-xl w-full">
            
            {/* Window Controls */}
            <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-xs text-text-muted font-mono">example.js</div>
              <button 
                onClick={handleCopy}
                className="text-text-muted hover:text-white transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Code Content */}
            <div className="p-6 overflow-x-auto">
              <pre className="font-mono text-sm leading-relaxed">
                <div key={activeEndpoint} className="animate-fade-in">
                  {endpoints[activeEndpoint].code.split('\n').map((line, i) => {
                    // Simple syntax coloring
                    const isComment = line.trim().startsWith('//');
                    const hasKeyword = /\b(const|await|import|from|method|headers|body)\b/.test(line);
                    const hasString = /'[^']*'|"[^"]*"/.test(line);
                    
                    return (
                      <div key={i} className="flex">
                        <span className="text-gray-600 select-none pr-4 text-right w-8 flex-shrink-0">{i + 1}</span>
                        <span className={
                          isComment ? 'text-gray-500' :
                          hasString ? 'text-green-400' :
                          hasKeyword ? 'text-purple-400' : 'text-gray-300'
                        }>
                          {line}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </pre>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DeveloperApi;
