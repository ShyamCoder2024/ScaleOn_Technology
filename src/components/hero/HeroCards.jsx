import { CalendarCheck, CheckCheck, MessageCircle, TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Mark } from '../ui/Logo';

// Small product UIs shown on the hero arc. All sizes are in `em`, so the
// cards scale with `--card-fs` at every breakpoint.

const shell = 'flex h-full w-full flex-col overflow-hidden rounded-[1.35em] p-[1.05em]';
const solid = 'bg-white text-ink shadow-[0_26px_50px_-24px_rgba(9,44,110,0.6)] ring-1 ring-white/70';
const label = 'font-mono text-[0.66em] font-medium uppercase tracking-[0.16em]';
const metric = 'text-[2.35em] font-medium leading-none tracking-[-0.05em]';

function CalendarCard() {
  return (
    <div className={cn(shell, solid)}>
      <div className="flex items-center justify-between">
        <span className={cn(label, 'text-ink/45')}>Booked by AI</span>
        <span className="grid size-[2em] place-items-center rounded-[0.65em] bg-azure-50 text-azure-600">
          <CalendarCheck className="size-[1.05em]" strokeWidth={2} />
        </span>
      </div>
      <div className="mt-auto">
        <p className={metric}>
          11:30
          <span className="ml-[0.2em] align-top text-[0.36em] font-normal tracking-normal text-ink/45">AM</span>
        </p>
        <p className="mt-[0.55em] text-[0.8em] text-ink/55">Tue · Consultation</p>
      </div>
      <p className="mt-[0.9em] flex items-center gap-[0.5em] rounded-full bg-mist px-[0.75em] py-[0.5em] text-[0.7em] font-medium">
        <span className="size-[0.6em] shrink-0 rounded-full bg-emerald-500" />
        Confirmed on WhatsApp
      </p>
    </div>
  );
}

function WhatsAppCard() {
  return (
    <div className={cn(shell, 'glass-card text-white')}>
      <div className="flex items-center gap-[0.6em]">
        <span className="grid size-[2.1em] shrink-0 place-items-center rounded-full bg-[#25d366] shadow-[0_6px_16px_-6px_rgba(37,211,102,0.9)]">
          <MessageCircle className="size-[1.05em]" strokeWidth={2.2} />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.86em] font-medium">WhatsApp</span>
          <span className="block text-[0.68em] text-white/70">Auto follow-up</span>
        </span>
      </div>
      <div className="mt-auto flex flex-col gap-[0.5em]">
        <p className="max-w-[86%] rounded-[1em] rounded-bl-[0.3em] bg-white/25 px-[0.8em] py-[0.55em] text-[0.72em] leading-snug">
          Is 5 PM free today?
        </p>
        <p
          className="toast-loop ml-auto flex max-w-[92%] items-end gap-[0.35em] rounded-[1em] rounded-br-[0.3em] bg-white px-[0.8em] py-[0.55em] text-[0.72em] leading-snug text-ink"
          style={{ '--d': '2.6s' }}
        >
          Yes! Booked for 5:00 PM
          <CheckCheck className="size-[1.1em] shrink-0 text-azure-500" strokeWidth={2.4} />
        </p>
      </div>
    </div>
  );
}

function ConversionsCard() {
  return (
    <div className={cn(shell, solid)}>
      <div className="flex items-center justify-between">
        <span className={cn(label, 'text-ink/45')}>Conversions</span>
        <TrendingUp className="size-[1.25em] text-azure-500" strokeWidth={2.2} />
      </div>
      <p className={cn(metric, 'mt-[0.55em]')}>+40%</p>
      <svg viewBox="0 0 120 52" className="mt-auto w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2a82ee" stopOpacity="0.3" />
            <stop offset="1" stopColor="#2a82ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 44C14 42 22 33 34 35S56 25 68 27 92 12 120 6V52H0Z" fill="url(#hero-area)" />
        <path
          className="draw-line"
          pathLength="1"
          d="M0 44C14 42 22 33 34 35S56 25 68 27 92 12 120 6"
          fill="none"
          stroke="#2a82ee"
          strokeWidth="2.4"
          strokeLinecap="round"
          style={{ '--d': 'calc(var(--intro-offset) + 1.1s)' }}
        />
        <circle cx="120" cy="6" r="3.6" fill="#2a82ee" stroke="#fff" strokeWidth="2" />
      </svg>
      <p className="mt-[0.5em] text-[0.7em] text-ink/45">vs. last quarter</p>
    </div>
  );
}

const WAVE = [0.8, 1.6, 2.2, 1.3, 2.4, 1.8, 1, 2, 1.4, 0.9];

function AgentCard() {
  return (
    <div className={cn(shell, 'glass-card items-center text-center text-white')}>
      <span className="relative mt-[0.35em] grid size-[3.7em] place-items-center rounded-full bg-white/20 ring-1 ring-white/60">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/35" />
        <Mark tone="light" className="relative size-[2.05em]" />
      </span>
      <p className="mt-[0.85em] text-[1.02em] font-medium leading-tight tracking-[-0.01em]">AI voice agent</p>
      <p className="mt-[0.4em] inline-flex items-center gap-[0.45em] font-mono text-[0.62em] uppercase tracking-[0.16em] text-white/80">
        <span className="size-[0.6em] rounded-full bg-volt shadow-[0_0_10px_rgba(212,245,92,0.9)]" />
        Live · 24/7
      </p>
      <div className="mt-auto flex h-[2.5em] items-center gap-[0.24em]">
        {WAVE.map((height, index) => (
          <span
            key={index}
            className="wave-bar w-[0.26em] rounded-full bg-white"
            style={{ height: `${height}em`, '--d': `${index * 95}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

function AutomationCard() {
  return (
    <div className={cn(shell, 'bg-ink text-white shadow-[0_30px_60px_-24px_rgba(5,15,40,0.8)] ring-1 ring-white/10')}>
      <div className="flex items-center justify-between">
        <span className={cn(label, 'text-white/45')}>Automation</span>
        <span className="size-[0.6em] rounded-full bg-volt shadow-[0_0_12px_rgba(212,245,92,0.9)]" />
      </div>
      <p className="mt-auto text-[1.06em] font-medium leading-[1.25] tracking-[-0.02em]">
        Answers calls, follows up <span className="text-white/45">and books — while you sleep.</span>
      </p>
      <div className="mt-[0.9em] flex items-center justify-between border-t border-white/10 pt-[0.75em]">
        <Mark tone="light" className="size-[1.35em]" />
        <span className="font-mono text-[0.6em] uppercase tracking-[0.16em] text-white/45">Scaleon</span>
      </div>
    </div>
  );
}

const BARS = [100, 84, 66, 50, 38, 30, 24];

function NoShowsCard() {
  return (
    <div className={cn(shell, solid)}>
      <div className="flex items-center justify-between">
        <span className={cn(label, 'text-ink/45')}>No-shows</span>
        <TrendingDown className="size-[1.25em] text-emerald-500" strokeWidth={2.2} />
      </div>
      <p className={cn(metric, 'mt-[0.55em]')}>−70%</p>
      <div className="mt-auto flex h-[3.4em] items-end gap-[0.3em]">
        {BARS.map((height, index) => (
          <span
            key={height}
            className={cn('bar-rise flex-1 rounded-[0.3em]', index === BARS.length - 1 ? 'bg-azure-500' : 'bg-azure-100')}
            style={{ height: `${height}%`, '--d': `${900 + index * 70}ms` }}
          />
        ))}
      </div>
      <p className="mt-[0.55em] text-[0.7em] text-ink/45">after AI reminders</p>
    </div>
  );
}

const PIPELINE = [
  { label: 'New lead', dot: 'bg-azure-200' },
  { label: 'Follow-up sent', dot: 'bg-amber-300' },
  { label: 'Deal won', dot: 'bg-volt' },
];

function PipelineCard() {
  return (
    <div className={cn(shell, 'glass-card text-white')}>
      <span className={cn(label, 'text-white/75')}>Lead pipeline</span>
      <ul className="mt-[0.85em] flex flex-col gap-[0.45em]">
        {PIPELINE.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-[0.55em] rounded-[0.75em] bg-white/20 px-[0.7em] py-[0.55em] text-[0.74em] font-medium ring-1 ring-white/25"
          >
            <span className={cn('size-[0.6em] shrink-0 rounded-full', item.dot)} />
            {item.label}
          </li>
        ))}
      </ul>
      <p className="mt-auto text-[0.7em] text-white/75">Every lead tracked automatically</p>
    </div>
  );
}

export { AgentCard, AutomationCard, CalendarCard, ConversionsCard, NoShowsCard, PipelineCard, WhatsAppCard };
