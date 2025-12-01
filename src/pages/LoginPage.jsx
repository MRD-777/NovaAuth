import React, { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Lock, ArrowRight, Github, Chrome, Check, Fingerprint, Activity } from 'lucide-react';
import SEO from '../components/home/SEO';

const ParticleBackground = lazy(() => import('../components/home/ParticleBackground'));

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = '/dashboard';
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex overflow-hidden font-sans selection:bg-accent-1/30">
      <SEO title="Login - NovaAuth" />

      {/* Left Side - Form */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center px-6 sm:px-12 lg:px-20 xl:px-24 relative z-20 bg-[#050505] border-r border-white/5">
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
            <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Welcome back</h1>
            <p className="text-white/50 text-lg">
              Securely access your dashboard and manage your API keys.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/70 uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-white/30 group-focus-within:text-accent-1 transition-colors" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-11 pr-4 py-4 bg-[#0A0E12] border border-white/10 rounded-xl text-white placeholder-white/20 focus:ring-2 focus:ring-accent-1/20 focus:border-accent-1 transition-all outline-none shadow-inner"
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-semibold text-white/70 uppercase tracking-wider">Password</label>
                <a href="#" className="text-xs text-accent-1 hover:text-accent-2 transition-colors font-medium">Forgot password?</a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-white/30 group-focus-within:text-accent-1 transition-colors" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-11 pr-4 py-4 bg-[#0A0E12] border border-white/10 rounded-xl text-white placeholder-white/20 focus:ring-2 focus:ring-accent-1/20 focus:border-accent-1 transition-all outline-none shadow-inner"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center py-4 px-4 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] text-base font-bold text-black bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
              ) : (
                <>
                  Sign In <ArrowRight className="ml-2 w-5 h-5" />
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
                <span className="px-4 bg-[#050505] text-white/40">Or continue with</span>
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
            Don't have an account?{' '}
            <Link to="/register" className="font-medium text-accent-1 hover:text-accent-2 transition-colors underline decoration-accent-1/30 underline-offset-4 hover:decoration-accent-1">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Visual Art */}
      <div className="hidden lg:flex flex-1 relative bg-[#000] overflow-hidden items-center justify-center perspective-1000">
        {/* Deep Atmospheric Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#1a365d_0%,_#000000_60%)]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay"></div>
        
        {/* Light Beams */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent-1/10 rounded-full blur-[150px] animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent-2/10 rounded-full blur-[150px] animate-pulse-slow delay-700"></div>

        {/* 3D Glass Stack */}
        <div className="relative z-10 transform rotate-y-12 rotate-x-6 hover:rotate-y-0 hover:rotate-x-0 transition-transform duration-700 ease-out">
          
          {/* Back Card (Code) */}
          <div className="absolute top-[-40px] left-[-40px] w-96 h-80 bg-[#0F1419]/90 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl transform translate-z-[-50px] opacity-60 scale-95">
             <div className="flex gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
             </div>
             <div className="space-y-2">
                <div className="h-2 w-3/4 bg-white/10 rounded"></div>
                <div className="h-2 w-1/2 bg-white/10 rounded"></div>
                <div className="h-2 w-5/6 bg-white/10 rounded"></div>
             </div>
          </div>

          {/* Main Card (Success State) */}
          <div className="w-96 bg-gradient-to-br from-[#161B22]/90 to-[#0B0F14]/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Success Icon */}
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-6 mx-auto border border-green-500/30 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
              <Check className="w-8 h-8 text-green-400" />
            </div>

            <h2 className="text-2xl font-bold text-white text-center mb-2">Authentication Complete</h2>
            <p className="text-text-muted text-center text-sm mb-8">
              Identity verified successfully via NovaAuth Secure Gateway.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#050505]/50 p-4 rounded-xl border border-white/5 text-center">
                <Fingerprint className="w-5 h-5 text-accent-1 mx-auto mb-2" />
                <div className="text-xs text-text-muted uppercase">Session ID</div>
                <div className="text-sm font-mono text-white">sess_8x92...</div>
              </div>
              <div className="bg-[#050505]/50 p-4 rounded-xl border border-white/5 text-center">
                <Activity className="w-5 h-5 text-accent-2 mx-auto mb-2" />
                <div className="text-xs text-text-muted uppercase">Latency</div>
                <div className="text-sm font-mono text-green-400">24ms</div>
              </div>
            </div>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500/50 to-transparent"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LoginPage;
