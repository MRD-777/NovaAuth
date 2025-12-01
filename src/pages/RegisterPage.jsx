import React, { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Lock, User, ArrowRight, Github, Chrome, Globe, Server, Database, Zap } from 'lucide-react';
import SEO from '../components/home/SEO';

const ParticleBackground = lazy(() => import('../components/home/ParticleBackground'));

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-row-reverse overflow-hidden font-sans selection:bg-accent-1/30">
      <SEO title="Create Account - NovaAuth" />

      {/* Right Side - Form (Reversed) */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center px-6 sm:px-12 lg:px-20 xl:px-24 relative z-20 bg-[#050505] border-l border-white/5">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none"></div>

        <div className="relative z-10">
          <div className="mb-12">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <div className="relative">
                <div className="absolute inset-0 bg-accent-1 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-[#1A1F26] to-[#0B0F14] border border-white/10 group-hover:border-accent-1/50 transition-colors">
                  <Shield className="w-6 h-6 text-accent-1" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-wide text-white group-hover:text-accent-1 transition-colors">NovaAuth</span>
            </Link>
          </div>

          <div className="mb-10">
            <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Create account</h1>
            <p className="text-white/50 text-lg">
              Join thousands of developers building secure apps.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/70 uppercase tracking-wider ml-1">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-white/30 group-focus-within:text-accent-1 transition-colors" />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-4 bg-[#0A0E12] border border-white/10 rounded-xl text-white placeholder-white/20 focus:ring-2 focus:ring-accent-1/20 focus:border-accent-1 transition-all outline-none shadow-inner"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/70 uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-white/30 group-focus-within:text-accent-1 transition-colors" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-4 bg-[#0A0E12] border border-white/10 rounded-xl text-white placeholder-white/20 focus:ring-2 focus:ring-accent-1/20 focus:border-accent-1 transition-all outline-none shadow-inner"
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/70 uppercase tracking-wider ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-white/30 group-focus-within:text-accent-1 transition-colors" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-4 bg-[#0A0E12] border border-white/10 rounded-xl text-white placeholder-white/20 focus:ring-2 focus:ring-accent-1/20 focus:border-accent-1 transition-all outline-none shadow-inner"
                  placeholder="Create a strong password"
                  required
                />
              </div>
              <p className="text-xs text-white/30 ml-1">Must be at least 8 characters</p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center py-4 px-4 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] text-base font-bold text-black bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
              ) : (
                <>
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest">
                <span className="px-4 bg-[#050505] text-white/40">Or register with</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center px-4 py-3.5 border border-white/10 rounded-xl bg-[#0A0E12] hover:bg-[#12171D] hover:border-white/20 transition-all group">
                <Github className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
                <span className="ml-3 text-sm font-medium text-white/80 group-hover:text-white">GitHub</span>
              </button>
              <button className="flex items-center justify-center px-4 py-3.5 border border-white/10 rounded-xl bg-[#0A0E12] hover:bg-[#12171D] hover:border-white/20 transition-all group">
                <Chrome className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
                <span className="ml-3 text-sm font-medium text-white/80 group-hover:text-white">Google</span>
              </button>
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-white/40">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-accent-1 hover:text-accent-2 transition-colors underline decoration-accent-1/30 underline-offset-4 hover:decoration-accent-1">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Left Side - Visual Art (Reversed) */}
      <div className="hidden lg:flex flex-1 relative bg-[#000] overflow-hidden items-center justify-center">
        {/* Deep Atmospheric Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_#2d1b4e_0%,_#000000_60%)]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay"></div>
        
        {/* Floating Nodes Visualization */}
        <div className="relative w-[600px] h-[600px] flex items-center justify-center">
          {/* Central Hub */}
          <div className="absolute z-20 w-32 h-32 rounded-full bg-[#161B22] border border-white/10 flex items-center justify-center shadow-[0_0_60px_rgba(124,58,237,0.3)] animate-pulse-slow">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-1/20 to-accent-2/20 flex items-center justify-center border border-white/5">
              <Globe className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Orbiting Nodes */}
          {[
            { icon: Server, color: 'text-blue-400', bg: 'bg-blue-500/20', label: 'API', angle: 0 },
            { icon: Database, color: 'text-green-400', bg: 'bg-green-500/20', label: 'DB', angle: 72 },
            { icon: Shield, color: 'text-red-400', bg: 'bg-red-500/20', label: 'Auth', angle: 144 },
            { icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/20', label: 'Edge', angle: 216 },
            { icon: Lock, color: 'text-purple-400', bg: 'bg-purple-500/20', label: 'TLS', angle: 288 },
          ].map((node, i) => (
            <div 
              key={i}
              className="absolute w-16 h-16 rounded-2xl bg-[#161B22]/80 backdrop-blur-md border border-white/10 flex flex-col items-center justify-center shadow-xl transition-all duration-1000"
              style={{
                transform: `rotate(${node.angle}deg) translate(180px) rotate(-${node.angle}deg)`,
              }}
            >
              <node.icon className={`w-6 h-6 ${node.color} mb-1`} />
              <span className="text-[10px] font-bold text-white/70 uppercase">{node.label}</span>
              
              {/* Connecting Line (Pseudo) */}
              <div 
                className="absolute top-1/2 left-1/2 w-[140px] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent -z-10 origin-left"
                style={{
                  transform: `rotate(${node.angle + 180}deg)`,
                  left: '50%',
                  top: '50%'
                }}
              ></div>
            </div>
          ))}

          {/* Orbit Rings */}
          <div className="absolute inset-0 border border-white/5 rounded-full scale-75 animate-spin-slow-reverse opacity-30"></div>
          <div className="absolute inset-0 border border-dashed border-white/10 rounded-full scale-100 animate-spin-slow opacity-20"></div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
