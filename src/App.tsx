import { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Letterbox from './components/Letterbox';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Ticker from './sections/Ticker';
import About from './sections/About';
import Experience from './sections/Experience';
import Community from './sections/Community';
import Visit from './sections/Visit';
import Founders from './sections/Founders';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!loaded) return;

    // Force scroll to top with multiple methods to ensure it works
    const resetScroll = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    // Reset immediately and after a brief delay
    resetScroll();
    setTimeout(resetScroll, 100);

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Immediately scroll to top after Lenis initializes
    lenis.scrollTo(0, { immediate: true, force: true });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger after Lenis is ready
    ScrollTrigger.refresh();

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf as any);
    };
  }, [loaded]);

  // Parallax hero content on scroll via raw scroll listener
  useEffect(() => {
    if (!loaded) return;

    const onScroll = () => {
      const sy = window.scrollY;
      const hc = document.querySelector('.hero-content') as HTMLElement;
      if (hc) hc.style.transform = `translateY(${sy * 0.22}px)`;
    };

    // Add scroll listener to Lenis, not window directly
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.on('scroll', onScroll);
    }

    return () => {
      if (lenis) {
        lenis.off('scroll', onScroll);
      }
    };
  }, [loaded]);

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      {loaded && (
        <>
          <Letterbox intensity="standard" />
          <CustomCursor />
          <Navigation />
          <Hero />
          <Ticker />
          <About />
          <Experience />
          <Community />
          <Visit />
          <Founders />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;
