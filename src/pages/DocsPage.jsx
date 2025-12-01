import React, { lazy, Suspense } from 'react';
import Navbar from '../components/home/Navbar';
import SEO from '../components/home/SEO';
import DocsLayout from '../components/docs/DocsLayout';
import DocsContent from '../components/docs/DocsContent';

const ParticleBackground = lazy(() => import('../components/home/ParticleBackground'));

const DocsPage = () => {
  const docsSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "NovaAuth API Documentation",
    "description": "Complete technical documentation for integrating NovaAuth authentication.",
    "articleSection": "API Reference"
  };

  return (
    <div className="min-h-screen text-text-primary  selection:bg-accent-1/30 selection:text-white relative">
      <SEO 
        title="Documentation - NovaAuth API Reference"
        description="Everything you need to integrate NovaAuth securely. API endpoints, SDKs, and guides."
        schema={docsSchema}
      />
      
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>

      <div className="relative z-10">
        <Navbar />
        <DocsLayout>
          <DocsContent />
        </DocsLayout>
      </div>
    </div>
  );
};

export default DocsPage;
