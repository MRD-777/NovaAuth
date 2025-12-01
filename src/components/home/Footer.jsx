import React from 'react';
import { Shield, Twitter, Github, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-transparent pt-24 pb-12 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-8 h-8 text-accent-1" />
              <span className="text-xl font-bold text-white">NovaAuth</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-8 max-w-xs">
              Hassle-free authentication platform that developers and teams love. Secure, fast, and scalable.
            </p>
            <div className="flex gap-5 mb-8">
              {[Twitter, Github, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-text-muted hover:text-white transition-colors transform hover:scale-110">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-medium text-green-500">All systems operational</span>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-bold text-white mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-accent-1 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">GraphQL APIs</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">Starter-kit</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-accent-1 transition-colors">About NovaAuth</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">Logos and media</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-accent-1 transition-colors">Support docs</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">Join discord</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-accent-1 transition-colors">Official Blog</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">Engineering Blog</a></li>
              <li><a href="#" className="hover:text-accent-1 transition-colors">Community</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
          <p>© {new Date().getFullYear()} NovaAuth Inc.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Code of conduct</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
