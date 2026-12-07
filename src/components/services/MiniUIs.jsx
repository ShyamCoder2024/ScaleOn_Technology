import { Bot, CalendarCheck, PhoneIncoming, Receipt, ShoppingCart } from 'lucide-react';
import { cn } from '../../lib/utils';

// Decorative product UIs for the service cards (rendered inside aria-hidden).

const WAVE = [0.4, 0.9, 0.6, 1, 0.5, 0.8, 0.45];

export function CallingUI() {
  return (
    <div className="flex h-full flex-col justify-between gap-3 p-4">
      <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_8px_24px_-16px_rgba(10,10,11,0.3)] ring-1 ring-ink/5">
        <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-azure-500 text-white">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-azure-400" />
          <PhoneIncoming className="relative size-4" strokeWidth={2.2} />
        </span>
        <span className="flex-1 leading-tight">
          <span className="block text-[13px] font-medium">Incoming call</span>
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">AI agent answering</span>
        </span>
        <span className="flex h-6 items-center gap-[3px]">
          {WAVE.map((height, index) => (
            <span
              key={index}
              className="wave-bar w-[3px] rounded-full bg-azure-500"
              style={{ height: `${height * 100}%`, '--d': `${index * 110}ms` }}
            />
          ))}
        </span>
      </div>
      <p className="max-w-[82%] self-start rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[13px] leading-snug text-ink/70 ring-1 ring-ink/5">
        Can I book a consultation for tomorrow?
      </p>
      <p className="toast-loop flex items-center gap-2 self-end rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[13px] text-white">
        <CalendarCheck className="size-4 text-volt" strokeWidth={2.2} />
        Booked · Tue 11:30 AM
      </p>
    </div>
  );
}

const COLUMNS = [
  { title: 'New', count: 3 },
  { title: 'Follow-up', count: 2 },
  { title: 'Won', count: 4 },
];

export function CrmUI() {
  return (
    <div className="@container relative grid h-full grid-cols-3 gap-2 p-4" style={{ '--gap': '8px' }}>
      {COLUMNS.map((column) => (
        <div key={column.title} className="flex flex-col gap-2 rounded-2xl bg-white/70 p-2 ring-1 ring-ink/5">
          <p className="flex items-center justify-between px-1 pt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink/50">
            {column.title}
            <span className="hidden text-ink/35 @min-[360px]:inline">{column.count}</span>
          </p>
          <span className="h-9 rounded-xl bg-mist" />
          <span className="h-9 rounded-xl bg-mist" />
        </div>
      ))}
      <div className="kanban-chip pointer-events-none absolute left-4 top-[50px] w-[calc((100%-48px)/3)] px-2">
        <div className="rounded-xl bg-ink p-2.5 text-white shadow-[0_14px_30px_-12px_rgba(10,10,11,0.6)]">
          <p className="flex items-center gap-2 text-[11.5px] font-medium">
            <span className="hidden size-5 shrink-0 place-items-center rounded-full bg-volt text-[9px] font-semibold text-ink @min-[360px]:grid">
              PS
            </span>
            <span className="truncate">Priya S.</span>
          </p>
          <p className="mt-1.5 truncate font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">WhatsApp</p>
        </div>
      </div>
    </div>
  );
}

const BARS = [38, 52, 44, 63, 58, 74, 69, 88];

export function SaasUI() {
  return (
    <div className="flex h-full flex-col gap-2.5 p-4">
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { label: 'Revenue', value: '₹4.8L', delta: '+18%' },
          { label: 'Orders', value: '1,284', delta: '+9%' },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-2xl bg-white p-3 ring-1 ring-ink/5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/45">{kpi.label}</p>
            <p className="mt-1 flex items-baseline justify-between text-[19px] font-medium tracking-[-0.03em]">
              {kpi.value}
              <span className="text-[11px] font-medium tracking-normal text-emerald-600">{kpi.delta}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-1 items-end gap-1.5 rounded-2xl bg-white p-3 ring-1 ring-ink/5">
        {BARS.map((height, index) => (
          <span
            key={index}
            className={cn('bar-grow flex-1 rounded-md', index === BARS.length - 1 ? 'bg-azure-500' : 'bg-azure-100')}
            style={{ height: `${height}%`, '--d': `${index * 90}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

const NODES = [
  { icon: ShoppingCart, label: 'New order' },
  { icon: Bot, label: 'AI checks stock' },
  { icon: Receipt, label: 'Invoice sent' },
];

export function CustomUI() {
  return (
    <div className="flex h-full flex-col justify-center gap-5 p-4">
      <div className="relative flex items-start justify-between px-1">
        <div className="absolute inset-x-[16%] top-6 h-[2px] overflow-hidden rounded-full bg-ink/10">
          <span className="flow-beam absolute inset-y-0 left-0 bg-[linear-gradient(90deg,transparent,#2a82ee,transparent)]" />
          <span
            className="flow-beam absolute inset-y-0 left-0 bg-[linear-gradient(90deg,transparent,#c2e83c,transparent)]"
            style={{ '--d': '1.3s' }}
          />
        </div>
        {NODES.map(({ icon: Icon, label }, index) => (
          <div key={label} className="relative flex w-1/3 flex-col items-center gap-2 text-center">
            <span
              className={cn(
                'grid size-12 place-items-center rounded-2xl shadow-[0_10px_24px_-14px_rgba(10,10,11,0.4)] ring-1',
                index === 1 ? 'bg-ink text-volt ring-ink' : 'bg-white text-ink ring-ink/5',
              )}
            >
              <Icon className="size-5" strokeWidth={2} />
            </span>
            <span className="text-[11.5px] font-medium leading-tight text-ink/70">{label}</span>
          </div>
        ))}
      </div>
      <p className="mx-auto flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-700 ring-1 ring-emerald-500/20">
        <span className="size-1.5 animate-blink rounded-full bg-emerald-500" />
        Synced to Sheets &amp; CRM
      </p>
    </div>
  );
}
