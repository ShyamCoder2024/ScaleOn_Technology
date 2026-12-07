import { CheckCheck, GraduationCap, Mic, Package, ShoppingBag, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Mark } from '../ui/Logo';

// Illustrative product screens for the "Our work" cards (aria-hidden).

const VOICE_WAVE = [0.35, 0.6, 0.9, 0.5, 0.75, 1, 0.55, 0.8, 0.4, 0.7, 0.95, 0.5, 0.65, 0.85, 0.45, 0.6, 0.3, 0.55];

function Pill({ children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/75 ring-1 ring-white/10',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function VoiceVisual({ accent }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-5 sm:p-10">
      <div className="rounded-3xl bg-white/[0.06] p-4 ring-1 ring-white/10">
        <div className="flex items-center gap-3">
          <span className="relative grid size-11 shrink-0 place-items-center rounded-full" style={{ background: accent }}>
            <span className="absolute inset-0 animate-pulse-ring rounded-full" style={{ background: accent }} />
            <Mic className="relative size-5 text-ink" strokeWidth={2.2} />
          </span>
          <span className="flex-1 leading-tight">
            <span className="block text-[14px] font-medium">Customer call</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">AI agent · live</span>
          </span>
          <span className="font-mono text-[12px] text-white/60">00:42</span>
        </div>
        <div className="mt-4 flex h-10 items-center gap-[3px]">
          {VOICE_WAVE.map((height, index) => (
            <span
              key={index}
              className="wave-bar flex-1 rounded-full"
              style={{ height: `${height * 100}%`, background: accent, '--d': `${index * 70}ms` }}
            />
          ))}
        </div>
      </div>
      <p className="max-w-[82%] self-start rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-3 text-[13.5px] leading-snug text-white/80">
        Do you have a slot tomorrow morning?
      </p>
      <p className="max-w-[82%] self-end rounded-2xl rounded-br-md bg-white px-4 py-3 text-[13.5px] leading-snug text-ink">
        Yes — 11:30 AM is free. Shall I book it for you?
      </p>
      <div className="flex flex-wrap justify-end gap-2">
        <Pill>
          <CheckCheck className="size-3.5" style={{ color: accent }} strokeWidth={2.4} />
          Appointment booked
        </Pill>
        <Pill>
          <CheckCheck className="size-3.5" style={{ color: accent }} strokeWidth={2.4} />
          CRM updated
        </Pill>
      </div>
    </div>
  );
}

const PRODUCTS = [
  { name: 'Classic tee', price: '₹899', tint: 'from-violet-100 to-violet-300' },
  { name: 'Canvas bag', price: '₹1,299', tint: 'from-amber-100 to-orange-200' },
  { name: 'Desk lamp', price: '₹2,499', tint: 'from-sky-100 to-sky-300' },
  { name: 'Mug set', price: '₹649', tint: 'from-emerald-100 to-emerald-300' },
  { name: 'Sneakers', price: '₹3,199', tint: 'from-rose-100 to-rose-300' },
  { name: 'Planter', price: '₹549', tint: 'from-lime-100 to-lime-300' },
];

export function CommerceVisual({ accent }) {
  return (
    <div className="flex h-full items-center p-5 sm:p-10">
      <div className="w-full rounded-3xl bg-white p-3 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between gap-3 px-2 py-1.5">
          <span className="text-[13px] font-semibold tracking-[-0.02em]">Your store</span>
          <span className="hidden flex-1 gap-1.5 sm:flex">
            <span className="h-2 w-12 rounded-full bg-mist" />
            <span className="h-2 w-9 rounded-full bg-mist" />
            <span className="h-2 w-10 rounded-full bg-mist" />
          </span>
          <span className="relative grid size-8 place-items-center rounded-full bg-mist">
            <ShoppingBag className="size-4" strokeWidth={2} />
            <span
              className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full text-[9px] font-semibold text-white"
              style={{ background: accent }}
            >
              3
            </span>
          </span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {PRODUCTS.map((product) => (
            <div key={product.name} className="rounded-2xl bg-mist p-1.5">
              <div className={cn('grid aspect-square place-items-center rounded-xl bg-gradient-to-br', product.tint)}>
                <Package className="size-5 text-ink/30" strokeWidth={1.6} />
              </div>
              <p className="mt-1.5 truncate px-1 text-[10.5px] font-medium">{product.name}</p>
              <p className="px-1 pb-0.5 text-[10.5px] text-ink/50">{product.price}</p>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-2xl bg-mist px-3 py-2.5">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/55">Admin · Config-driven</span>
          <span className="relative h-5 w-9 rounded-full" style={{ background: accent }}>
            <span className="absolute right-0.5 top-0.5 size-4 rounded-full bg-white shadow" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function LmsVisual({ accent }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-5 sm:p-10">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-3xl bg-white/[0.06] p-4 ring-1 ring-white/10">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">Active learners</p>
          <p className="mt-2 text-[30px] font-medium leading-none tracking-[-0.04em]">5,000+</p>
        </div>
        <div className="rounded-3xl bg-white/[0.06] p-4 ring-1 ring-white/10">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">Grading</p>
          <p className="mt-2 flex items-center gap-2 text-[30px] font-medium leading-none tracking-[-0.04em]">
            Auto
            <Sparkles className="size-5" style={{ color: accent }} strokeWidth={2} />
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 rounded-3xl bg-white/[0.06] p-4 ring-1 ring-white/10">
        <svg viewBox="0 0 80 80" className="size-20 shrink-0 -rotate-90">
          <circle cx="40" cy="40" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="7" />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={accent}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * 0.14}
          />
        </svg>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-[14px] font-medium">
            <GraduationCap className="size-4 shrink-0" style={{ color: accent }} strokeWidth={2} />
            AI-generated quiz
          </p>
          <p className="mt-1 text-[12.5px] text-white/50">Banking basics · 10 questions · 86% avg.</p>
          <div className="mt-3 flex flex-col gap-1.5">
            {[92, 74, 58].map((width) => (
              <span key={width} className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full rounded-full" style={{ width: `${width}%`, background: accent }} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const CHAT = [
  { from: 'them', text: 'Hi! Is the festive offer still on?' },
  { from: 'us', text: 'Yes — 20% off till Sunday. Shall I reserve one for you?' },
  { from: 'them', text: 'Yes please!' },
  { from: 'us', text: 'Done. See you soon!' },
];

export function WhatsAppVisual({ accent }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-5 sm:p-10">
      <div className="rounded-3xl bg-[#0b141a] p-4 ring-1 ring-white/10">
        <div className="flex items-center gap-3 border-b border-white/10 pb-3">
          <span className="grid size-9 place-items-center rounded-full bg-white">
            <Mark className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-[13.5px] font-medium">Your business</span>
            <span className="block text-[11px]" style={{ color: accent }}>
              online · replies instantly
            </span>
          </span>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {CHAT.map((message, index) => (
            <p
              key={index}
              className={cn(
                'max-w-[82%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug',
                message.from === 'us'
                  ? 'self-end rounded-br-md bg-[#005c4b] text-white'
                  : 'self-start rounded-bl-md bg-[#202c33] text-white/85',
              )}
            >
              {message.text}
              {message.from === 'us' && <CheckCheck className="ml-1.5 inline size-3.5 text-sky-300" strokeWidth={2.4} />}
            </p>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Pill>Broadcast campaigns</Pill>
        <Pill>Auto follow-ups</Pill>
        <Pill>Instant support</Pill>
      </div>
    </div>
  );
}
