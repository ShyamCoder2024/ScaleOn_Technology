import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Bot, CheckCheck, Workflow } from 'lucide-react';
import { results } from '../lib/content';
import { useScrollEffects } from '../lib/hooks';
import { cn } from '../lib/utils';
import { PillLink } from './ui/Button';
import { CountUp } from './ui/CountUp';
import { Mark } from './ui/Logo';
import { Reveal } from './ui/Reveal';
import { Eyebrow } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

const CHIPS = {
  bot: { className: 'bg-volt text-ink', icon: Bot },
  flow: { className: 'bg-azure-500 text-white', icon: Workflow },
  mark: { className: 'bg-ink', icon: null },
};

const HEADLINE = [
  'ScaleOn', 'is', 'a', 'Pune-based', 'software', 'agency.', 'We', 'build', 'AI', 'agents,', { chip: 'bot' },
  'automation', { chip: 'flow' }, 'and', 'SaaS', 'tools', { chip: 'mark' }, 'that', 'replace', 'manual', 'work',
  '—', 'so', 'you', 'can', 'grow', 'without', 'hiring', 'more', 'people.',
];

function Chip({ type }) {
  const { className, icon: Icon } = CHIPS[type];
  return (
    <span
      className={cn(
        'mx-[0.08em] inline-grid size-[0.92em] -translate-y-[0.06em] place-items-center rounded-[0.26em] align-middle',
        className,
      )}
    >
      {Icon ? <Icon className="size-[0.52em]" strokeWidth={2.2} /> : <Mark tone="light" className="size-[0.6em]" />}
    </span>
  );
}

function Token({ token, progress, range, live }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const content = typeof token === 'string' ? token : <Chip type={token.chip} />;
  return (
    <motion.span style={live ? { opacity } : undefined} aria-hidden={typeof token === 'string' ? undefined : true}>
      {content}
    </motion.span>
  );
}

function ScrollHeadline() {
  const ref = useRef(null);
  const live = useScrollEffects();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 82%', 'end 42%'] });
  const step = 1 / HEADLINE.length;

  return (
    <h2
      ref={ref}
      id="about-title"
      className="text-balance text-[30px] font-medium leading-[1.14] tracking-[-0.035em] text-ink sm:text-[40px] lg:text-[50px]"
    >
      {HEADLINE.map((token, index) => (
        <span key={index}>
          <Token token={token} progress={scrollYProgress} range={[index * step, (index + 1) * step]} live={live} />
          {index < HEADLINE.length - 1 ? ' ' : null}
        </span>
      ))}
    </h2>
  );
}

const [noShows, conversions, dataEntry, operations] = results;

const card = 'relative flex h-full flex-col overflow-hidden rounded-[28px] p-6 sm:p-7';
const metric = 'text-[56px] font-medium leading-none tracking-[-0.05em] sm:text-[64px]';

function OperationsCard() {
  return (
    <TiltCard max={3} className={cn(card, 'sky-gradient min-h-[380px] text-white [--edge:rgb(255_255_255/0.9)] sm:min-h-[420px] lg:min-h-full')}>
      <img
        src="/hero/clouds-near-1200.webp"
        alt=""
        width="1200"
        height="233"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -bottom-6 left-1/2 w-[190%] max-w-none -translate-x-1/2 select-none sm:w-[150%]"
      />
      <Eyebrow tone="dark" className="text-white/75">Always on</Eyebrow>
      <p className={cn(metric, 'mt-auto pt-24')}>
        <CountUp value={operations.value} suffix={operations.suffix} />
      </p>
      <p className="mt-3 max-w-[22ch] text-[17px] leading-snug text-white/85">
        {operations.label} — your AI agents answer, follow up and book while you sleep.
      </p>
      <div className="relative mt-6 flex flex-col gap-2 pb-2 sm:max-w-[300px]">
        {['AI agent answered a new enquiry', 'Lead synced to your CRM'].map((text, index) => (
          <span
            key={text}
            className="toast-loop flex items-center gap-2.5 rounded-2xl bg-white/95 px-3.5 py-2.5 text-[13px] font-medium text-ink shadow-[0_14px_30px_-14px_rgba(8,30,70,0.45)]"
            style={{ '--d': `${index * 1.4}s` }}
          >
            <CheckCheck className="size-4 shrink-0 text-azure-600" strokeWidth={2.4} aria-hidden="true" />
            {text}
          </span>
        ))}
      </div>
    </TiltCard>
  );
}

function StatCard({ result, tone, note }) {
  const tones = {
    mist: 'bg-mist text-ink',
    volt: 'bg-volt text-ink [--edge:rgb(255_255_255/0.95)]',
    ink: 'bg-ink text-white [--edge:rgb(212_245_92/0.8)]',
  };
  return (
    <TiltCard max={4} className={cn(card, tones[tone], 'min-h-[240px]')}>
      <p className={cn('font-mono text-[11px] font-medium uppercase tracking-[0.18em]', tone === 'ink' ? 'text-white/50' : 'text-ink/55')}>
        {result.label}
      </p>
      <p className={cn(metric, 'mt-auto pt-10')}>
        <CountUp value={result.value} suffix={result.suffix} />
      </p>
      <p className={cn('mt-3 max-w-[30ch] text-[15px] leading-relaxed', tone === 'ink' ? 'text-white/60' : 'text-ink/65')}>
        {note}
      </p>
    </TiltCard>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20 sm:py-28">
      <div className="leave mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-16">
          <Reveal>
            <Eyebrow>About us</Eyebrow>
          </Reveal>
          <div>
            <ScrollHeadline />
            <Reveal delay={100} className="mt-8 flex flex-col gap-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[52ch] text-pretty text-[15px] leading-relaxed text-muted sm:text-[17px]">
                From the first call to the final invoice, we automate the work that slows your team down — built
                around how you already work, and live in weeks, not months.
              </p>
              <PillLink href="#contact" variant="ink" className="shrink-0 self-start sm:self-auto">
                Get your free plan
              </PillLink>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[minmax(250px,auto)_minmax(250px,auto)]">
          <Reveal variant="scale" className="sm:col-span-2 lg:row-span-2">
            <OperationsCard />
          </Reveal>
          <Reveal variant="scale" delay={90}>
            <StatCard result={noShows} tone="mist" note="Automatic WhatsApp reminders before every appointment." />
          </Reveal>
          <Reveal variant="scale" delay={180}>
            <StatCard result={conversions} tone="volt" note="Instant replies and follow-ups for every single lead." />
          </Reveal>
          <Reveal variant="scale" delay={270} className="sm:col-span-2">
            <StatCard result={dataEntry} tone="ink" note="Invoices, records and reports that update themselves — no more copy-paste between tools." />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
