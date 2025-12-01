import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';

const useSmoothScroll = () => {
  useEffect(() => {
    // Defer initialization until page is loaded
    const initLenis = () => {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
      });

      // Sync Lenis scroll with GSAP's Ticker
      lenis.on('scroll', gsap.updateRoot);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);

      // Handle anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          lenis.scrollTo(this.getAttribute('href'));
        });
      });

      return () => {
        lenis.destroy();
        gsap.ticker.remove((time) => {
          lenis.raf(time * 1000);
        });
      };
    };

    // Wait for page to be interactive
    if (document.readyState === 'complete') {
      return initLenis();
    } else {
      window.addEventListener('load', initLenis);
      return () => window.removeEventListener('load', initLenis);
    }
  }, []);
};

export default useSmoothScroll;
