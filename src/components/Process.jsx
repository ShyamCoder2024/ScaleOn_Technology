import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Check, Rocket, ScanSearch, TrendingUp } from 'lucide-react';
import { steps } from '../lib/content';
import { useScrollEffects } from '../lib/hooks';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const ICONS = [ScanSearch, Rocket, TrendingUp];
const THRESHOLDS = [0.02, 0.36, 0.7];

function StepBadge({ index, fill, live }) {
  const threshold = THRESHOLDS[index];
  const opacity = useTransform(fill, [threshold - 0.06, threshold], [0, 1]);
  const scale = useTransform(fill, [threshold - 0.06, threshold], [0.6, 1]);
  return (
    <span
      aria-hidden="true"
      className="absolute left-0 top-0 grid size-14 place-items-center rounded-full border border-line bg-white font-mono text-[13px] font-medium text-ink/45"
    >
      0{index + 1}
      <motion.span
        style={live ? { opacity, scale } : undefined}
        className="absolute inset-[-1px] grid place-items-center rounded-full bg-volt text-ink shadow-[0_8px_24px_-8px_rgba(160,200,40,0.9)]"
      >
        0{index + 1}
      </motion.span>
    </span>
  );
}

function StepCard({ step, index, fill, live }) {
  const Icon = ICONS[index];
  return (
    <li className="relative pl-[76px] lg:pl-0 lg:pt-[84px]">
      <StepBadge index={index} fill={fill} live={live} />
      <Reveal
        variant="scale"
        delay={index * 100}
        className="h-full rounded-[28px] border border-line bg-white p-6 transition-shadow duration-700 hover:shadow-[0_30px_60px_-36px_rgba(10,10,11,0.35)] sm:p-8"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink/45">
            Step 0{index + 1}
          </span>
          <span className="pop grid size-10 place-items-center rounded-2xl bg-azure-50 text-azure-600">
            <Icon className="size-[18px]" strokeWidth={2} aria-hidden="true" />
          </span>
        </div>
        <h3 className="mt-6 text-[34px] font-medium leading-none tracking-[-0.045em] sm:text-[42px]">{step.title}</h3>
        <p className="mt-3 text-[16px] leading-relaxed text-muted">{step.description}</p>
        <ul className="cascade draw mt-6 flex flex-col gap-2.5 border-t border-line pt-5">
          {step.deliverables.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[14.5px] text-ink/75">
              <Check className="size-4 text-azure-500" strokeWidth={2.6} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </li>
  );
}

export function Process() {
  const trackRef = useRef(null);
  const live = useScrollEffects();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 80%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="process" aria-labelledby="process-title" className="relative py-24 sm:py-32">
      <div className="leave mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          id="process-title"
          eyebrow="How it works"
          title="From manual to automated in three steps."
          description="Most systems go live in 2–4 weeks. We handle the audit, build and integration — so you never have to pause your operations."
        />

        <div ref={trackRef} className="relative mt-16 sm:mt-20">
          <div aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-[2px] rounded-full bg-line lg:hidden">
            <motion.span
              style={live ? { scaleY: fill } : undefined}
              className="block h-full w-full origin-top rounded-full bg-azure-500"
            />
          </div>
          <div aria-hidden="true" className="absolute left-7 right-0 top-[27px] hidden h-[2px] rounded-full bg-line lg:block">
            <motion.span
              style={live ? { scaleX: fill } : undefined}
              className="block h-full w-full origin-left rounded-full bg-azure-500"
            />
          </div>

          <ol className="relative grid gap-6 lg:grid-cols-3">
            {steps.map((step, index) => (
              <StepCard key={step.title} step={step} index={index} fill={fill} live={live} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
