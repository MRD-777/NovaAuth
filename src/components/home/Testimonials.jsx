import React from 'react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const testimonials = [
  { name: "Sarah Jenkins", role: "CTO, TechCorp", text: "NovaAuth reduced our auth dev time by 80%. The token rotation is seamless.", avatar: "SJ" },
  { name: "Mike Chen", role: "Lead Dev, StartupX", text: "Best authentication service we've used. The API is incredibly intuitive.", avatar: "MC" },
  { name: "Emma Wilson", role: "Security Engineer", text: "The audit logs are comprehensive and easy to filter. Perfect for compliance.", avatar: "EW" },
  { name: "David Kim", role: "Backend Lead", text: "Session monitoring gives us real-time visibility. Game changer for security.", avatar: "DK" },
  { name: "Lisa Martinez", role: "CTO, CloudBase", text: "RBAC implementation was straightforward. Saved us weeks of development.", avatar: "LM" },
  { name: "Tom Anderson", role: "DevOps Manager", text: "The documentation is excellent. We integrated NovaAuth in less than a day.", avatar: "TA" },
];

const Testimonials = () => {
  // Duplicate for infinite effect
  const row1 = [...testimonials, ...testimonials];
  const row2 = [...testimonials.slice(2), ...testimonials.slice(0, 2), ...testimonials.slice(2), ...testimonials.slice(0, 2)];
  const row3 = [...testimonials.slice(4), ...testimonials.slice(0, 4), ...testimonials.slice(4), ...testimonials.slice(0, 4)];

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 bg-transparent relative overflow-hidden   backdrop-blur-md">
      <div className={`mb-16 text-center testimonials-header transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} gsap-reveal`}>
        <h2 className="text-3xl lg:text-4xl font-bold mb-4">Trusted by Developers</h2>
        <p className="text-text-muted">See what teams are saying about NovaAuth</p>
      </div>

      <div className="relative">
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

        {/* Row 1 - Left to Right */}
        <div className="flex gap-6 mb-6 animate-infinite-scroll">
          {row1.map((item, i) => (
            <div key={i} className="flex-shrink-0 w-80 p-6 rounded-2xl bg-card border border-white/5 hover:border-accent-1/20 transition-all group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-1 to-accent-2 flex items-center justify-center text-background font-bold">
                  {item.avatar}
                </div>
                <div>
                  <div className="font-bold text-white">{item.name}</div>
                  <div className="text-xs text-text-muted">{item.role}</div>
                </div>
              </div>
              <p className="text-text-muted text-sm leading-relaxed group-hover:text-text-primary transition-colors">
                "{item.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Row 2 - Right to Left */}
        <div className="flex gap-6 mb-6 animate-infinite-scroll-reverse">
          {row2.map((item, i) => (
            <div key={i} className="flex-shrink-0 w-80 p-6 rounded-2xl bg-card border border-white/5 hover:border-accent-1/20 transition-all group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                  {item.avatar}
                </div>
                <div>
                  <div className="font-bold text-white">{item.name}</div>
                  <div className="text-xs text-text-muted">{item.role}</div>
                </div>
              </div>
              <p className="text-text-muted text-sm leading-relaxed group-hover:text-text-primary transition-colors">
                "{item.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Row 3 - Left to Right */}
        <div className="flex gap-6 animate-infinite-scroll-slow">
          {row3.map((item, i) => (
            <div key={i} className="flex-shrink-0 w-80 p-6 rounded-2xl bg-card border border-white/5 hover:border-accent-1/20 transition-all group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-background font-bold">
                  {item.avatar}
                </div>
                <div>
                  <div className="font-bold text-white">{item.name}</div>
                  <div className="text-xs text-text-muted">{item.role}</div>
                </div>
              </div>
              <p className="text-text-muted text-sm leading-relaxed group-hover:text-text-primary transition-colors">
                "{item.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
