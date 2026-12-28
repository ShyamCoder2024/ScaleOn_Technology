import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { products } from '../lib/content';
import { useScrollEffects } from '../lib/hooks';
import { PillLink } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SheetPlate } from './ui/SheetPlate';
import { TiltCard } from './ui/TiltCard';
import { BeatSteps } from './work/BeatSteps';
import { ProductDialog } from './work/ProductDialog';
import { ProductVideo } from './work/ProductVideo';

const featured = products.filter((product) => product.featured);
const suite = products.filter((product) => !product.featured);

// Cards pin one after another; each pinned card eases back slightly as the
// next one slides over it. A card taller than the viewport scrolls until its
// bottom edge is visible before it pins (see .stack-card), so nothing is hidden.
function FeaturedCard({ product, index, total, progress, live, onOpen }) {
  const wrapperRef = useRef(null);
  const cardRef = useRef(null);
  const [video, setVideo] = useState(null);
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.045]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => {
      wrapper.style.setProperty('--card-h', `${card.offsetHeight}px`);
    });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="stack-card sticky pb-5 sm:pb-6"
      style={{ '--sticky-top': `calc(var(--stack-top) + ${index * 14}px)` }}
    >
      <motion.article
        ref={cardRef}
        style={live ? { scale } : undefined}
        aria-labelledby={`product-${product.id}`}
        className="origin-top overflow-hidden rounded-[26px] bg-ink-2 shadow-[0_-24px_60px_-28px_rgba(0,0,0,0.9)] ring-1 ring-white/10 lg:grid lg:grid-cols-[1fr_1.12fr]"
      >
        <div className="flex flex-col p-6 sm:p-10 lg:p-11">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
              <span className="size-1.5 rounded-full" style={{ background: product.accent }} />
              {product.category}
            </span>
            <span className="font-mono text-[11px] tracking-[0.16em] text-white/35">
              0{index + 1} / 0{total}
            </span>
          </div>
          <p className="mt-7 text-[13px] font-medium text-white/50 sm:mt-9">{product.name}</p>
          <h3
            id={`product-${product.id}`}
            className="mt-1.5 max-w-[17ch] text-balance text-[28px] font-medium leading-[1.06] tracking-[-0.035em] sm:text-[38px]"
          >
            {product.title}
          </h3>
          <p className="mt-4 max-w-[48ch] text-pretty text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
            {product.description}
          </p>
          <BeatSteps beats={product.beats} accent={product.accent} video={video} className="-mx-3.5 mt-6" />
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-auto lg:pt-8">
            {product.link ? (
              <PillLink href={product.link} variant="light" target="_blank" rel="noopener noreferrer">
                View live project
              </PillLink>
            ) : (
              <PillLink href="#contact" variant="light">
                Build this for me
              </PillLink>
            )}
            <ul className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div
          className="relative border-t border-white/10 p-3 sm:p-6 lg:flex lg:items-center lg:border-l lg:border-t-0 lg:p-8"
          style={{ background: `radial-gradient(80% 70% at 70% 25%, ${product.accent}33, transparent 70%)` }}
        >
          <div className="relative w-full">
            <ProductVideo
              product={product}
              large
              onVideo={setVideo}
              className="rounded-[18px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/10 sm:rounded-[22px]"
            />
            <button
              type="button"
              onClick={onOpen}
              aria-label={`Watch the ${product.name} walkthrough full size`}
              className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-ink/75 text-white ring-1 ring-white/15 backdrop-blur transition-[scale,background-color] duration-500 ease-out-expo hover:scale-105 active:scale-95 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
            >
              <Maximize2 className="size-4" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

// The whole card is clickable through the heading button's stretched ::after.
function SuiteCard({ product, onOpen }) {
  return (
    <TiltCard
      as="article"
      max={0}
      id={`product-${product.id}`}
      className="group/card relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[22px] bg-ink-2 ring-1 ring-white/10 [--edge:rgb(255_255_255/0.6)] transition-[translate,scale,box-shadow] duration-500 ease-out-expo data-[active=true]:duration-500 hover:-translate-y-1 active:scale-[0.985] hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-volt"
    >
      <div className="p-2" style={{ background: `radial-gradient(90% 80% at 70% 10%, ${product.accent}38, transparent 70%)` }}>
        <ProductVideo product={product} playThreshold={0.6} className="rounded-[16px] ring-1 ring-white/10" />
      </div>
      <div className="flex flex-1 flex-col p-5 pt-4">
        <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/55">
          <span className="size-1.5 rounded-full" style={{ background: product.accent }} />
          {product.category}
        </span>
        <h4 className="mt-3 text-[19px] font-medium leading-tight tracking-[-0.025em]">
          <button type="button" onClick={onOpen} className="text-left outline-none after:absolute after:inset-0 after:content-['']">
            {product.name}
          </button>
        </h4>
        <p className="mt-1.5 text-pretty text-[14px] leading-snug text-white/55">{product.title}</p>
        {/* The card opens a viewer with the full description. The same text is
            kept here for screen readers, search engines and AI assistants,
            which read the page without opening it. */}
        <div className="sr-only">
          <p>{product.description}</p>
          <ol>
            {product.beats.map((beat) => (
              <li key={beat.at}>{beat.label}</li>
            ))}
          </ol>
          <ul>
            {product.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-2 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70 transition-colors group-hover/card:text-white"
        >
          Watch walkthrough
          <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-out-expo group-hover/card:rotate-45" strokeWidth={2.2} />
        </span>
      </div>
    </TiltCard>
  );
}

function SuiteRail({ onOpen }) {
  const railRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const start = rail.scrollLeft <= 4;
    const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    setEdges((current) => (current.start === start && current.end === end ? current : { start, end }));
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  const scrollBy = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    const [first, second] = rail.querySelectorAll('li');
    const step = second && first ? second.offsetLeft - first.offsetLeft : 320;
    const perView = Math.max(1, Math.floor((rail.clientWidth + 8) / step));
    rail.scrollBy({ left: direction * step * perView, behavior: 'smooth' });
  };

  return (
    <>
      <div className="mx-auto flex w-full max-w-[1240px] items-end justify-between gap-6 px-5 sm:px-8">
        <Reveal>
          <h3 className="max-w-[20ch] text-balance text-[26px] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[34px]">
            The complete ScaleOn suite
          </h3>
          <p className="mt-3 max-w-[52ch] text-pretty text-[15px] leading-relaxed text-white/55">
            Payments, healthcare, education, compliance, construction and more — each one ready to be branded and set up
            for your business.
          </p>
        </Reveal>
        <div className="hidden shrink-0 gap-2 sm:flex">
          {[
            [-1, 'Previous products', ArrowLeft, edges.start],
            [1, 'Next products', ArrowRight, edges.end],
          ].map(([direction, label, Icon, disabled]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={disabled}
              onClick={() => scrollBy(direction)}
              className="grid size-11 place-items-center rounded-full text-white ring-1 ring-white/20 transition-[background-color,opacity,scale] duration-300 hover:bg-white/10 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt disabled:pointer-events-none disabled:opacity-30"
            >
              <Icon className="size-4" strokeWidth={2.2} />
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={railRef}
        aria-label="More ScaleOn products"
        onScroll={updateEdges}
        className="scrollbar-none mt-8 flex w-full snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 pb-6 pt-2 sm:scroll-px-8 sm:px-8 lg:gap-5 lg:scroll-px-[max(2rem,calc((100%-1240px)/2+2rem))] lg:px-[max(2rem,calc((100%-1240px)/2+2rem))]"
      >
        {suite.map((product) => (
          <li key={product.id} className="w-[84vw] max-w-[380px] shrink-0 snap-start sm:w-[46vw] lg:w-[360px] xl:w-[376px]">
            <SuiteCard product={product} onOpen={() => onOpen(product.id)} />
          </li>
        ))}
      </ul>
    </>
  );
}

export function Work() {
  const stackRef = useRef(null);
  const live = useScrollEffects();
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });
  const [openIndex, setOpenIndex] = useState(null);

  const open = useCallback((id) => setOpenIndex(products.findIndex((product) => product.id === id)), []);
  const close = useCallback(() => setOpenIndex(null), []);
  const navigate = useCallback(
    (delta) => setOpenIndex((current) => (current == null ? current : (current + delta + products.length) % products.length)),
    [],
  );

  return (
    <section id="work" aria-labelledby="work-title" className="px-2 sm:px-3">
      <div className="relative isolate rounded-[28px] text-white sm:rounded-[36px]">
        <SheetPlate className="bg-ink" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] rounded-t-[inherit] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(42,130,238,0.28),transparent_70%)]"
        />
        <div className="relative mx-auto w-full max-w-[1240px] px-5 pt-20 sm:px-8 sm:pt-28">
          <SectionHeading
            id="work-title"
            tone="dark"
            eyebrow="Our products"
            title="Software that runs real businesses."
            description="Thirteen platforms we have designed and built for Indian businesses — from restaurants and schools to hospitals and builders. Watch each one at work, then let us tailor it to yours."
          />
        </div>
        <div
          ref={stackRef}
          className="relative mx-auto w-full max-w-[1240px] px-3 pb-12 pt-14 [--stack-top:84px] sm:px-8 sm:pb-16 sm:pt-16 sm:[--stack-top:100px]"
        >
          {featured.map((product, index) => (
            <FeaturedCard
              key={product.id}
              product={product}
              index={index}
              total={featured.length}
              progress={scrollYProgress}
              live={live}
              onOpen={() => open(product.id)}
            />
          ))}
        </div>

        <div className="relative pb-20 sm:pb-28">
          <SuiteRail onOpen={open} />
          <p className="mx-auto mt-10 w-full max-w-[1240px] px-5 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-white/35 sm:px-8">
            Walkthroughs show representative screens. Every deployment is configured and branded for your business.
          </p>
        </div>
      </div>
      <ProductDialog products={products} index={openIndex} onClose={close} onNavigate={navigate} />
    </section>
  );
}
