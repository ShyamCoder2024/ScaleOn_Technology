import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { products } from '../lib/content';
import { useScrollEffects } from '../lib/hooks';
import { PillLink } from './ui/Button';
import { SectionHeading } from './ui/SectionHeading';
import { CommerceVisual, LmsVisual, VoiceVisual, WhatsAppVisual } from './work/ProductVisuals';

const VISUALS = {
  voice: VoiceVisual,
  commerce: CommerceVisual,
  lms: LmsVisual,
  whatsapp: WhatsAppVisual,
};

// Cards pin one after another; each pinned card eases back slightly as the
// next one slides over it. A card taller than the viewport scrolls until its
// bottom edge is visible before it pins (see .stack-card), so nothing is hidden.
function ProductCard({ product, index, total, progress, live }) {
  const wrapperRef = useRef(null);
  const cardRef = useRef(null);
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.045]);
  const Visual = VISUALS[product.id];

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
        aria-labelledby={`work-${product.id}`}
        className="origin-top overflow-hidden rounded-[26px] bg-ink-2 shadow-[0_-24px_60px_-28px_rgba(0,0,0,0.9)] ring-1 ring-white/10 lg:grid lg:min-h-[520px] lg:grid-cols-[1.05fr_1fr]"
      >
        <div className="flex flex-col p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
              <span className="size-1.5 rounded-full" style={{ background: product.accent }} />
              {product.eyebrow}
            </span>
            <span className="font-mono text-[11px] tracking-[0.16em] text-white/35">
              0{index + 1} / 0{total}
            </span>
          </div>
          <h3
            id={`work-${product.id}`}
            className="mt-7 max-w-[16ch] text-balance text-[28px] font-medium leading-[1.06] tracking-[-0.035em] sm:mt-10 sm:text-[40px]"
          >
            {product.title}
          </h3>
          <p className="mt-4 max-w-[46ch] text-pretty text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
            {product.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/70"
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-8 lg:mt-auto lg:pt-10">
            {product.link ? (
              <PillLink href={product.link} variant="light" target="_blank" rel="noopener noreferrer">
                View live project
              </PillLink>
            ) : (
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-white"
              >
                Build this for my business
                <ArrowUpRight
                  className="size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative min-h-[320px] border-t border-white/10 lg:border-l lg:border-t-0"
          style={{ background: `radial-gradient(80% 70% at 70% 25%, ${product.accent}2e, transparent 70%)` }}
        >
          <Visual accent={product.accent} />
        </div>
      </motion.article>
    </div>
  );
}

export function Work() {
  const stackRef = useRef(null);
  const live = useScrollEffects();
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });

  return (
    <section id="work" aria-labelledby="work-title" className="px-2 sm:px-3">
      <div className="relative rounded-[28px] bg-ink text-white sm:rounded-[36px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] rounded-t-[inherit] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(42,130,238,0.28),transparent_70%)]"
        />
        <div className="relative mx-auto w-full max-w-[1240px] px-5 pt-20 sm:px-8 sm:pt-28">
          <SectionHeading
            id="work-title"
            tone="dark"
            eyebrow="Our work"
            title="Growth engines, already running."
            description="Products we have designed, built and shipped — live systems handling real customers and real data every day."
          />
        </div>
        <div
          ref={stackRef}
          className="relative mx-auto w-full max-w-[1240px] px-3 pb-12 pt-14 [--stack-top:84px] sm:px-8 sm:pb-20 sm:pt-16 sm:[--stack-top:100px]"
        >
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              total={products.length}
              progress={scrollYProgress}
              live={live}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
