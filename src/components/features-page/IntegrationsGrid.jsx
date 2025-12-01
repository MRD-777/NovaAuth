import React from 'react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const integrations = [
  {
    name: "React",
    logo: "⚛️",
    description: "Hooks and components for React apps"
  },
  {
    name: "Next.js",
    logo: "▲",
    description: "Server-side rendering with authentication"
  },
  {
    name: "Node.js",
    logo: "🟢",
    description: "Native SDK for Node.js backends"
  },
  {
    name: "Express",
    logo: "🚂",
    description: "Middleware for Express.js applications"
  }
];

const IntegrationsGrid = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 relative">
      <div className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Seamless Integrations</h2>
          <p className="text-text-muted text-lg">Works with your favorite frameworks and tools</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-white/10 bg-card hover:bg-white/5 hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer text-center"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform filter grayscale group-hover:grayscale-0">
                {integration.logo}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{integration.name}</h3>
              <p className="text-text-muted text-sm">{integration.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntegrationsGrid;
