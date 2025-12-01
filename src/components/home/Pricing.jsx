import React from 'react';
import { Check } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const plans = [
  {
    name: "Basic",
    price: "Free",
    desc: "For hobby projects",
    features: ["1,000 API calls/mo", "2 API Keys", "1 Team Member", "Community Support"],
    cta: "Start Free",
  },
  {
    name: "Pro",
    price: "$49",
    period: "/mo",
    desc: "For growing startups",
    features: ["100k API calls/mo", "10 API Keys", "5 Team Members", "Priority Support", "Audit Logs"],
    cta: "Start Trial",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For large scale",
    features: ["Unlimited API calls", "Unlimited Keys", "Unlimited Team", "Dedicated SLA", "SSO Integration"],
    cta: "Contact Sales",
  }
];

const Pricing = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="pricing" className="py-24 bg-transparent relative">
      <div className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16 gsap-reveal">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Pricing</h2>
          <p className="text-text-muted">Choose the perfect plan for your needs</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`pricing-card gsap-reveal relative p-8 rounded-3xl border transition-all duration-300 hover:scale-105 hover:-translate-y-2 ${
                plan.popular 
                  ? 'bg-card border-accent-1 shadow-[0_0_40px_rgba(74,184,255,0.15)]' 
                  : 'bg-card border-white/10 hover:border-white/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-4 right-4 px-3 py-1 bg-accent-1 text-background text-xs font-bold rounded-full uppercase tracking-wider">
                  Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-medium text-text-muted mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  {plan.period && <span className="text-text-muted">{plan.period}</span>}
                </div>
                <p className="text-sm text-text-muted mt-2">{plan.desc}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-text-primary">
                    <Check className={`w-4 h-4 ${plan.popular ? 'text-accent-1' : 'text-gray-500'}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                plan.popular 
                  ? 'bg-accent-1 text-background hover:bg-accent-2 shadow-lg hover:shadow-accent-1/25' 
                  : 'bg-white/5 text-white hover:bg-white/10'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
