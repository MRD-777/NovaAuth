import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;
  
  const getLinkClass = (path) => `
    px-5 py-1.5 text-sm font-medium rounded-full transition-all duration-300
    ${isActive(path) 
      ? 'bg-[#1A1F26] text-white shadow-lg border border-white/5' 
      : 'text-text-muted hover:text-white hover:bg-white/5'}
  `;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'} pointer-events-none`}>
      <div 
        className={`
          relative flex items-center justify-between 
          bg-[#0F1419]/40 backdrop-blur-lg border border-white/10 shadow-2xl 
          transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
          pointer-events-auto animate-slide-down
          ${scrolled ? 'w-[90%] max-w-7xl rounded-full px-6 py-3' : 'w-auto rounded-full px-3 py-2 gap-12'}
        `}
      >
        
        {/* Logo */}
        <div className={`flex items-center gap-2 ${scrolled ? '' : 'pl-3'}`}>
          <Shield className="w-6 h-6 text-white" />
          <Link to="/" className="text-lg font-bold tracking-wide text-white">NovaAuth</Link>
        </div>

        {/* Center Pill Navigation */}
        <div className="hidden md:flex items-center bg-black/40 rounded-full p-1 border border-white/5">
          <Link to="/" className={getLinkClass('/')}>Home</Link>
          <Link to="/features" className={getLinkClass('/features')}>Features</Link>
          <Link to="/pricing" className={getLinkClass('/pricing')}>Pricing</Link>
          <Link to="/docs" className={getLinkClass('/docs')}>Docs</Link>
          <Link to="/api" className={getLinkClass('/api')}>API</Link>
        </div>

        {/* Right CTA */}
        <div className={`hidden md:flex items-center ${scrolled ? '' : 'pr-1'}`}>
          <Link to="/register" className="px-6 py-2 bg-[#1A1F26] hover:bg-[#232932] text-white text-sm font-medium rounded-full transition-all border border-white/10 hover:border-white/20 shadow-lg">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-4 mx-4 p-4 bg-[#0F1419] border border-white/10 rounded-2xl flex flex-col gap-2 shadow-2xl animate-fade-in md:hidden pointer-events-auto">
            <Link to="/" className={`px-4 py-3 rounded-xl transition-colors ${isActive('/') ? 'text-white bg-white/10' : 'text-text-muted hover:text-white hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/features" className={`px-4 py-3 rounded-xl transition-colors ${isActive('/features') ? 'text-white bg-white/10' : 'text-text-muted hover:text-white hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>Features</Link>
            <Link to="/docs" className={`px-4 py-3 rounded-xl transition-colors ${isActive('/docs') ? 'text-white bg-white/10' : 'text-text-muted hover:text-white hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>Docs</Link>
            <Link to="/api" className={`px-4 py-3 rounded-xl transition-colors ${isActive('/api') ? 'text-white bg-white/10' : 'text-text-muted hover:text-white hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>API</Link>
            <Link to="/pricing" className={`px-4 py-3 rounded-xl transition-colors ${isActive('/pricing') ? 'text-white bg-white/10' : 'text-text-muted hover:text-white hover:bg-white/5'}`} onClick={() => setIsOpen(false)}>Pricing</Link>
            <div className="h-px bg-white/10 my-2"></div>
            <Link to="/register" className="w-full py-3 bg-white/5 text-white font-medium rounded-xl border border-white/10 block text-center" onClick={() => setIsOpen(false)}>
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
