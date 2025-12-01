import React, { lazy, Suspense, useEffect } from 'react';
import Navbar from '../components/home/Navbar';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import useSmoothScroll from '../hooks/useSmoothScroll';
import SEO from '../components/home/SEO';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Lazy load heavy/below-fold components
const ParticleBackground = lazy(() => import('../components/home/ParticleBackground'));
const DashboardPreview = lazy(() => import('../components/home/DashboardPreview'));
const HowItWorks = lazy(() => import('../components/home/HowItWorks'));
const DeveloperApi = lazy(() => import('../components/home/DeveloperApi'));
const Pricing = lazy(() => import('../components/home/Pricing'));
const Testimonials = lazy(() => import('../components/home/Testimonials'));
const FinalCTA = lazy(() => import('../components/home/FinalCTA'));
const Footer = lazy(() => import('../components/home/Footer'));

function Home() {
  useSmoothScroll();

  useEffect(() => {
    // Global Scroll Animation for elements with class 'gsap-reveal'
    const ctx = gsap.context(() => {
      const elements = document.querySelectorAll('.gsap-reveal');
      
      elements.forEach((el) => {
        gsap.fromTo(el,
          { 
            y: 50, 
            opacity: 0,
            filter: "blur(10px)"
          },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "NovaAuth",
    "applicationCategory": "SecurityApplication",
    "operatingSystem": "Cloud",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  return (
    <div className="min-h-screen text-text-primary overflow-x-hidden selection:bg-accent-1/30 selection:text-white relative">
      <SEO 
        title="Enterprise Auth for Modern Devs" 
        schema={homeSchema}
      />
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Suspense fallback={<div className="h-screen" />}>
            <DashboardPreview />
            <HowItWorks />
            <DeveloperApi />
            <Pricing />
            <Testimonials />
            <FinalCTA />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}

export default Home;
