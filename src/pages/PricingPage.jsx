import React, { lazy, Suspense, useState } from 'react';
import { Check, X, HelpCircle, ChevronDown, Minus, Plus } from 'lucide-react';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import SEO from '../components/home/SEO';
import Pricing from '../components/home/Pricing';

const ParticleBackground = lazy(() => import('../components/home/ParticleBackground'));

const comparisonData = [
  { feature: "Monthly Active Users", basic: "1,000", pro: "10,000", enterprise: "Unlimited" },
  { feature: "API Rate Limit", basic: "60/min", pro: "1,000/min", enterprise: "Custom" },
  { feature: "Data Retention", basic: "7 days", pro: "90 days", enterprise: "Unlimited" },
  { feature: "SLA Support", basic: false, pro: "99.9%", enterprise: "99.99%" },
  { feature: "SSO (SAML/OIDC)", basic: false, pro: false, enterprise: true },
  { feature: "Audit Logs", basic: false, pro: true, enterprise: true },
  { feature: "Custom Domain", basic: false, pro: true, enterprise: true },
  { feature: "Dedicated Support", basic: false, pro: "Priority Email", enterprise: "24/7 Phone & Slack" },
];

const faqs = [
  {
    q: "Can I upgrade or downgrade my plan at any time?",
    a: "Yes, you can change your plan at any time. When upgrading, you will be charged a prorated amount. When downgrading, the new rate will apply at the start of the next billing cycle."
  },
  {
    q: "What happens if I exceed my API limits?",
    a: "We will notify you when you approach your limit. For the Pro plan, we offer auto-scaling options. On the Free plan, requests may be rate-limited until the next cycle."
  },
  {
    q: "Do you offer discounts for open source projects?",
    a: "Yes! We love open source. Contact our team with details about your project, and we can set you up with a free Pro plan."
  },
  {
    q: "Is there a long-term contract?",
    a: "No, all our plans are month-to-month. You can cancel at any time without penalty. We also offer annual billing with a 20% discount."
  }
];

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/5 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className={`text-lg font-medium transition-colors ${isOpen ? 'text-accent-1' : 'text-white group-hover:text-accent-1'}`}>
          {question}
        </span>
        <div className={`p-2 rounded-full transition-all duration-300 ${isOpen ? 'bg-accent-1/10 rotate-180' : 'bg-white/5 group-hover:bg-white/10'}`}>
          <ChevronDown className={`w-5 h-5 ${isOpen ? 'text-accent-1' : 'text-text-muted'}`} />
        </div>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-text-muted leading-relaxed pr-8">
          {answer}
        </p>
      </div>
    </div>
  );
};

const PricingPage = () => {
  return (
    <div className="min-h-screen bg-[#0B0F14] text-text-primary selection:bg-accent-1/30 selection:text-white relative">
      <SEO title="Pricing - NovaAuth" />
      
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>

      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <div className="pt-32 pb-20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-accent-1/5 blur-[100px] pointer-events-none"></div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-1/10 text-accent-1 text-xs font-medium mb-6 border border-accent-1/20">
              <span>Simple Pricing</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Transparent pricing for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-1 to-accent-2">
                every stage of growth
              </span>
            </h1>
            <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
              Start for free, scale as you grow. No hidden fees, no surprise charges. 
              Just secure authentication for your users.
            </p>
          </div>
        </div>

        {/* Pricing Cards (Reused) */}
        <div className="-mt-8 mb-24">
          <Pricing />
        </div>

        {/* Comparison Table */}
        <section className="py-24 container mx-auto px-6 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-accent-1/5 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Compare Plans</h2>
            <p className="text-text-muted">Detailed feature breakdown to help you decide</p>
          </div>

          <div className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-[#0F1419]/40 backdrop-blur-xl shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="py-6 px-8 text-lg font-bold text-white w-1/4">Feature</th>
                    <th className="py-6 px-8 text-lg font-bold text-white w-1/4">Basic</th>
                    <th className="py-6 px-8 text-lg font-bold text-accent-1 w-1/4 bg-accent-1/5 border-x border-white/5">Pro</th>
                    <th className="py-6 px-8 text-lg font-bold text-white w-1/4">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                      <td className="py-5 px-8 text-text-muted font-medium group-hover:text-white transition-colors">{row.feature}</td>
                      <td className="py-5 px-8 text-white font-medium">
                        {typeof row.basic === 'boolean' ? (
                          row.basic ? <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center"><Check className="w-4 h-4 text-green-400" /></div> : <Minus className="w-5 h-5 text-white/20" />
                        ) : row.basic}
                      </td>
                      <td className="py-5 px-8 text-white font-bold bg-accent-1/5 border-x border-white/5">
                        {typeof row.pro === 'boolean' ? (
                          row.pro ? <div className="w-8 h-8 rounded-full bg-accent-1/20 flex items-center justify-center"><Check className="w-4 h-4 text-accent-1" /></div> : <Minus className="w-5 h-5 text-white/20" />
                        ) : row.pro}
                      </td>
                      <td className="py-5 px-8 text-white font-medium">
                        {typeof row.enterprise === 'boolean' ? (
                          row.enterprise ? <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center"><Check className="w-4 h-4 text-green-400" /></div> : <Minus className="w-5 h-5 text-white/20" />
                        ) : row.enterprise}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-6 max-w-3xl relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-text-muted">Everything you need to know about the product and billing.</p>
            </div>

            <div className="bg-[#0F1419]/40 backdrop-blur-md rounded-3xl border border-white/10 p-8 shadow-2xl">
              {faqs.map((faq, i) => (
                <FaqItem key={i} question={faq.q} answer={faq.a} />
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-text-muted mb-6">Still have questions?</p>
              <button className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-medium transition-all hover:scale-105">
                Contact Support
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default PricingPage;
