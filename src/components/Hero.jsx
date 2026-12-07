import { Fragment, useEffect, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { useFinePointer, useReducedMotionPref } from '../lib/hooks';
import { PillLink } from './ui/Button';
import { CloudLayer } from './hero/CloudLayer';
import { HeroArc } from './hero/HeroArc';
import { IntroLogo } from './hero/IntroLogo';

const HEADLINE = [
  ['We', 'build', 'the', 'tools'],
  ['that', 'build', 'your', 'growth.'],
];

function usePointerParallax(enabled) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 50, damping: 18, mass: 0.7 });
  const smoothY = useSpring(y, { stiffness: 50, damping: 18, mass: 0.7 });

  useEffect(() => {
    if (!enabled) return undefined;
    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      x.set((event.clientX / window.innerWidth) * 2 - 1);
      y.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [enabled, x, y]);

  return [smoothX, smoothY];
}

export function Hero() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotionPref();
  const finePointer = useFinePointer();

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.3 });
  const [px, py] = usePointerParallax(finePointer && !reduced);

  const frameScale = useTransform(progress, [0, 1], [1, 0.93]);
  const copyY = useTransform(progress, [0, 1], [0, 150]);
  const copyOpacity = useTransform(progress, [0, 0.5], [1, 0]);
  const arcY = useTransform(progress, [0, 1], [0, 70]);
  const arcRotateX = useTransform([progress, py], ([p, pointer]) => p * 14 - pointer * 2.5);
  const arcRotateY = useTransform(px, (pointer) => pointer * 4);
  const farX = useTransform(px, (pointer) => pointer * -8);
  const farY = useTransform(progress, [0, 1], [0, 150]);
  const midX = useTransform(px, (pointer) => pointer * -16);
  const midY = useTransform(progress, [0, 1], [0, 95]);
  const nearX = useTransform(px, (pointer) => pointer * -30);
  const nearY = useTransform(progress, [0, 1], [0, -40]);

  const live = (value) => (reduced ? undefined : value);

  return (
    <section ref={sectionRef} id="top" aria-labelledby="hero-title" className="hero relative px-2 pt-2 sm:px-3 sm:pt-3">
      <IntroLogo />

      <motion.div
        style={live({ scale: frameScale, transformOrigin: '50% 35%' })}
        className="hero-frame relative isolate flex flex-col overflow-hidden bg-azure-600"
      >
        <div className="hero-zoom pointer-events-none absolute inset-0 -z-10">
          <div className="sky-gradient absolute inset-0" />
          <div className="absolute left-1/2 top-[-18%] h-[70%] w-[95%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.26),transparent)]" />
          <CloudLayer layer="far" x={live(farX)} y={live(farY)} />
          <CloudLayer layer="mid" x={live(midX)} y={live(midY)} priority />
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center pb-12 pt-28 sm:pb-20 sm:pt-32 lg:pb-16 lg:pt-36 short:pb-6 short:pt-[104px]">
          <motion.div
            style={live({ y: copyY, opacity: copyOpacity })}
            className="mx-auto flex w-full max-w-5xl flex-col items-center px-5 text-center"
          >
            <p
              className="fade-rise glass-dark inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/90 sm:text-[11px]"
              style={{ '--d': '80ms' }}
            >
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-volt" />
                <span className="relative size-2 rounded-full bg-volt" />
              </span>
              AI agents · Automation · SaaS
            </p>

            <h1
              id="hero-title"
              className="mt-6 text-balance text-[42px] font-[440] leading-[1.02] tracking-[-0.045em] text-white sm:mt-7 sm:text-[62px] lg:text-[78px] xl:text-[86px] short:mt-5 short:text-[64px]"
            >
              {HEADLINE.map((line, lineIndex) => (
                <Fragment key={lineIndex}>
                  {line.map((word, wordIndex) => (
                    <Fragment key={word + wordIndex}>
                      <span className="word-mask">
                        <span className="line-rise" style={{ '--d': `${160 + (lineIndex * 4 + wordIndex) * 55}ms` }}>
                          {word}
                        </span>
                      </span>
                      {wordIndex < line.length - 1 || lineIndex === 0 ? ' ' : null}
                    </Fragment>
                  ))}
                  {lineIndex === 0 && <br className="hidden sm:block" />}
                </Fragment>
              ))}
            </h1>

            <p
              className="fade-rise mt-6 max-w-[36ch] text-pretty text-[15px] leading-relaxed text-white/80 sm:mt-7 sm:max-w-[46ch] sm:text-[17px] short:mt-5"
              style={{ '--d': '560ms' }}
            >
              AI-powered tools that work at the speed of thought — trustworthy, powerful and ready to transform your
              manual operations.
            </p>

            <div
              className="fade-rise mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 short:mt-6"
              style={{ '--d': '680ms' }}
            >
              <PillLink href="#solutions" variant="glass" icon={false}>
                <span className="sm:hidden">Our solutions</span>
                <span className="hidden sm:inline">Explore solutions</span>
              </PillLink>
              <PillLink href="#contact" variant="volt">
                <span className="sm:hidden">Free plan</span>
                <span className="hidden sm:inline">Get your free plan</span>
              </PillLink>
            </div>
          </motion.div>

          <HeroArc rotateX={live(arcRotateX)} rotateY={live(arcRotateY)} y={live(arcY)} />
        </div>

        <div className="hero-zoom pointer-events-none absolute inset-0 z-20">
          <CloudLayer layer="near" x={live(nearX)} y={live(nearY)} />
        </div>

        <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 z-40 opacity-35" />
      </motion.div>
    </section>
  );
}
