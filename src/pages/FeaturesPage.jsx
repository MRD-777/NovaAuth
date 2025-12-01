import React, { lazy, Suspense } from 'react';
import Navbar from '../components/home/Navbar';
import SEO from '../components/home/SEO';
import useSmoothScroll from '../hooks/useSmoothScroll';
import FeaturesHero from '../components/features-page/FeaturesHero';
import FeaturesGrid from '../components/features-page/FeaturesGrid';
import DeepDiveFeature from '../components/features-page/DeepDiveFeature';
import DeveloperSection from '../components/features-page/DeveloperSection';
import SecurityGrid from '../components/features-page/SecurityGrid';
import IntegrationsGrid from '../components/features-page/IntegrationsGrid';
import FeaturesCTA from '../components/home/FinalCTA';

const ParticleBackground = lazy(() => import('../components/home/ParticleBackground'));
const Footer = lazy(() => import('../components/home/Footer'));

// Deep Dive Illustrations
const TokenRotationIllustration = () => (
  <div className="glass-card p-8 rounded-2xl border-2 border-blue-400/20">
    <div className="space-y-4">
      <div className="text-xs text-text-muted mb-4">CAS Token Rotation Flow</div>
      <div className="bg-gradient-to-r from-blue-400/10 to-blue-400/5 p-4 rounded-xl border border-blue-400/20">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-mono">Old Token</span>
          <span className="text-xs text-blue-400">Compare</span>
        </div>
        <div className="h-1 bg-blue-400/30 rounded-full"></div>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-green-400/20 flex items-center justify-center">
          <span className="text-green-400 text-xs">✓</span>
        </div>
        <span className="text-sm text-text-muted">Atomic Swap</span>
      </div>
      <div className="bg-gradient-to-r from-green-400/10 to-green-400/5 p-4 rounded-xl border border-green-400/20">
        <div className="flex items-center justify-between">
          <span className="text-sm font-mono">New Token</span>
          <span className="text-xs text-green-400">Issued</span>
        </div>
      </div>
    </div>
  </div>
);

const TwoFAIllustration = () => (
  <div className="glass-card p-8 rounded-2xl border-2 border-green-400/20">
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-32 h-32 mx-auto bg-white/5 rounded-xl border border-green-400/20 p-4 mb-4">
          <div className="grid grid-cols-4 grid-rows-4 gap-1">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="bg-green-400/20 rounded-sm"></div>
            ))}
          </div>
        </div>
        <div className="text-xs text-text-muted">Scan QR Code</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-mono text-green-400 mb-2">123456</div>
        <div className="text-xs text-text-muted">6-Digit TOTP Code</div>
      </div>
    </div>
  </div>
);

const SessionsIllustration = () => (
  <div className="glass-card p-6 rounded-2xl border-2 border-purple-400/20 space-y-3">
    {['Desktop • Chrome • New York', 'Mobile • Safari • London', 'Desktop • Firefox • Tokyo'].map((session, i) => (
      <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-purple-400/10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-400"></div>
          <span className="text-sm text-text-muted">{session}</span>
        </div>
        <button className="text-xs text-purple-400 hover:text-purple-300">Revoke</button>
      </div>
    ))}
  </div>
);

function FeaturesPage() {
  useSmoothScroll();

  const featuresSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Features - NovaAuth",
    "description": "Comprehensive authentication features for modern applications"
  };

  return (
    <div className="min-h-screen text-text-primary overflow-x-hidden selection:bg-accent-1/30 selection:text-white relative">
      <SEO 
        title="Features - Powerful Authentication Tools"
        description="Explore NovaAuth's enterprise-grade authentication features: Token Rotation, 2FA, API Keys, RBAC, Session Management, and Audit Logs."
        schema={featuresSchema}
      />
      
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>

      <div className="relative z-10">
        <Navbar />
        
        <main>
          <FeaturesHero />
          <FeaturesGrid />
          
          {/* Deep Dive Sections */}
          <DeepDiveFeature
            title="Atomic Token Rotation"
            description="Prevent replay attacks with our Compare-And-Set (CAS) token rotation mechanism. Each refresh invalidates the previous token atomically, ensuring no window for reuse."
            benefits={[
              "Atomic compare-and-swap prevents race conditions",
              "Automatic token family invalidation on suspicious activity",
              "Zero-downtime rotation for high-traffic applications"
            ]}
            illustration={<TokenRotationIllustration />}
          />

          <DeepDiveFeature
            title="Two-Factor Authentication"
            description="Implement TOTP-based 2FA with QR code generation and temporary verification tokens. Seamlessly integrate with authenticator apps like Google Authenticator or Authy."
            benefits={[
              "Time-based one-time passwords (TOTP) support",
              "QR code generation for easy setup",
              "Backup codes for account recovery"
            ]}
            illustration={<TwoFAIllustration />}
            reverse
          />

          <DeepDiveFeature
            title="Real-Time Session Monitoring"
            description="Track every active session with device fingerprinting, geolocation, and last activity timestamps. Revoke suspicious sessions instantly from the dashboard."
            benefits={[
              "Device and browser detection",
              "Geolocation tracking for anomaly detection",
              "One-click session revocation"
            ]}
            illustration={<SessionsIllustration />}
          />

          <DeveloperSection />
          <SecurityGrid />
          <IntegrationsGrid />
          <FeaturesCTA />
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}

export default FeaturesPage;
