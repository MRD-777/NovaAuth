import React, { useState, useEffect } from 'react';

const sections = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'getting-started', title: 'Getting Started' },
  { id: 'authentication', title: 'Authentication' },
  { id: 'two-factor', title: 'Two-Factor Auth' },
  { id: 'sessions', title: 'Sessions' },
  { id: 'api-keys', title: 'API Keys' },
  { id: 'rbac', title: 'RBAC & Permissions' },
  { id: 'audit-logs', title: 'Audit Logs' },
  { id: 'token-rotation', title: 'Token Rotation' },
  { id: 'rate-limits', title: 'Rate Limits' },
  { id: 'errors', title: 'Error Codes' },
  { id: 'security', title: 'Security Overview' },
  { id: 'sdk-examples', title: 'SDK Examples' }
];

const DocsSidebar = () => {
  const [activeSection, setActiveSection] = useState('getting-started');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -35% 0px' }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed header
      const y = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <aside className="w-full h-full lg:h-[calc(100vh-8rem)] lg:sticky lg:top-24 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent hover:scrollbar-thumb-accent-1/50 transition-colors pb-20">
      <nav className="space-y-0.5">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-300 relative group ${
              activeSection === section.id
                ? 'text-white font-medium bg-white/5 shadow-[0_0_20px_rgba(74,184,255,0.1)]'
                : 'text-text-muted hover:text-white hover:bg-white/5'
            }`}
          >
            {/* Active Indicator Line */}
            {activeSection === section.id && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-accent-1 rounded-r-full shadow-[0_0_10px_#4AB8FF]"></div>
            )}
            
            <span className={`relative z-10 ${activeSection === section.id ? 'translate-x-1' : 'group-hover:translate-x-1'} transition-transform duration-300 inline-block`}>
              {section.title}
            </span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default DocsSidebar;
