import React, { useState } from 'react';
import DocsSidebar from './DocsSidebar';
import { Menu, X, ChevronRight } from 'lucide-react';

const DocsLayout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen pt-24 pb-16 relative selection:bg-accent-1/30 selection:text-white">
      {/* Ambient Background Glows */}
      <div className="fixed top-20 left-0 w-96 h-96 bg-accent-1/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-accent-2/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-[1400px] relative z-10">
        
        {/* Breadcrumbs & Mobile Toggle */}
        <div className="flex items-center gap-4 mb-8 lg:mb-10 text-sm text-text-muted border-b border-white/5 pb-6">
          <button 
            className="lg:hidden p-2 -ml-2 text-white hover:bg-white/5 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-2">
            <span className="hover:text-white transition-colors cursor-pointer">Docs</span>
            <ChevronRight className="w-3.5 h-3.5 text-white/20" />
            <span className="text-white font-medium bg-white/5 px-2 py-0.5 rounded text-xs tracking-wide border border-white/10">API REFERENCE</span>
          </div>
        </div>

        <div className="flex gap-16 relative">
          {/* Sidebar (Desktop) */}
          <div className="hidden lg:block w-64 flex-shrink-0 border-r border-white/10">
            <DocsSidebar />
          </div>

          {/* Sidebar (Mobile Drawer) */}
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
              <div className="absolute left-0 top-0 bottom-0 w-72 bg-[#0B0F14] border-r border-white/10 p-6 pt-24 overflow-y-auto shadow-2xl animate-slide-right">
                <DocsSidebar />
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1 min-w-0 max-w-4xl">
            
            <div className="space-y-24">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocsLayout;
