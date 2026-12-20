import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Audience } from './components/Audience';
import { CTA } from './components/CTA';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Industries } from './components/Industries';
import { Overview } from './components/Overview';
import { Principles } from './components/Principles';
import { ProblemSolution } from './components/ProblemSolution';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Work } from './components/Work';

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add('app-ready');
  }, []);

  // One shared observer pauses CSS animations inside off-screen sections.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const targets = document.querySelectorAll('main > section, footer');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.dataset.offscreen = entry.isIntersecting ? 'false' : 'true';
        });
      },
      { rootMargin: '160px 0px 160px 0px' },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Industries />
        <About />
        <ProblemSolution />
        <Services />
        <Work />
        <Process />
        <Overview />
        <Audience />
        <Principles />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </MotionConfig>
  );
}
