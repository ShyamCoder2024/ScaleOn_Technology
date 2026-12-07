import { BarChart3, CalendarCheck, Database, Headphones, MessageCircle, Phone, PhoneCall, Settings, UserCheck, Workflow } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import { Anim, Avatar, BellButton, Chip, Frame, Label, pop, Swap, Toast, Top, UserChip, Window } from '../kit.jsx';

const product = products.find((item) => item.id === 'voice');
const ACCENT = product.accent;

const TRANSCRIPT = [
  [1.4, 'ai', 'Hi! Thanks for calling Skyline Realty. How can I help you today?'],
  [3.0, 'caller', 'Looking for a 2BHK in Baner, budget around 80 lakh.'],
  [4.7, 'ai', 'Great choice. Is it for self-use? When can you visit?'],
  [6.3, 'caller', 'Self-use. Saturday morning works for me.'],
  [7.6, 'ai', 'Done — Saturday, 11 AM. Details are on your WhatsApp.'],
];

const SPEAKING = [
  [1.4, 2.8],
  [3.0, 4.5],
  [4.7, 6.1],
  [6.3, 7.4],
  [7.6, 9.0],
];

const FIELDS = [
  ['Name', 'Rohan Kulkarni', 3.3],
  ['Phone', '+91 98220 41230', 0.9],
  ['Looking for', '2BHK apartment', 3.6],
  ['Location', 'Baner, Pune', 3.8],
  ['Budget', '₹75–80 L', 4.0],
  ['Intent', 'Self-use · Sat visit', 6.6],
];

const ACTIONS = [
  [CalendarCheck, 'Site visit booked', 'Sat, 14 Dec · 11:00 AM', 8.3],
  [Database, 'Lead synced to CRM', 'Stage: Visit scheduled', 8.9],
  [MessageCircle, 'WhatsApp confirmation sent', 'Location pin + brochure', 9.5],
  [UserCheck, 'Assigned to Amit (sales)', 'Reminder set for Friday', 10.1],
];

function seeded(seed) {
  let s = seed;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

function Waveform() {
  const bars = 42;
  return (
    <div className="flex h-[56px] items-center gap-[3px]">
      {Array.from({ length: bars }, (_, i) => {
        const rand = seeded(i * 7 + 3);
        const k = [];
        for (let t = 0; t <= 12; t += 0.2) {
          const talking = SPEAKING.some(([a, b]) => t >= a && t <= b);
          const envelope = Math.sin((i / (bars - 1)) * Math.PI) * 0.6 + 0.4;
          const level = talking ? 0.2 + rand() * 0.8 * envelope : 0.08 + rand() * 0.05;
          k.push([t, `transform:scaleY(${level.toFixed(2)})`]);
        }
        return (
          <Anim
            key={i}
            k={k}
            ease="ease-in-out"
            className="h-full w-[4px] rounded-full"
            style={{ background: i % 3 === 0 ? '#fb7185' : ACCENT }}
          />
        );
      })}
    </div>
  );
}

function Orb() {
  const ring = (delay) => {
    const k = [];
    for (let start = delay; start < 12; start += 1.6) {
      k.push([start, 'opacity:.55;transform:scale(1)'], [start + 1.5, 'opacity:0;transform:scale(1.7)']);
    }
    return k;
  };
  return (
    <div className="relative grid size-[64px] shrink-0 place-items-center">
      <Anim k={ring(0)} ease="ease-out" className="absolute inset-0 rounded-full" style={{ background: `${ACCENT}55` }} />
      <Anim k={ring(0.8)} ease="ease-out" className="absolute inset-0 rounded-full" style={{ background: `${ACCENT}55` }} />
      <span
        className="relative grid size-[64px] place-items-center rounded-full"
        style={{ background: `radial-gradient(circle at 35% 30%, #fecdd3, ${ACCENT} 55%, #9f1239)` }}
      >
        <Headphones size={24} strokeWidth={2} className="text-white" />
      </span>
    </div>
  );
}

function LiveCall() {
  const timer = [[0, '00:00'], ...Array.from({ length: 9 }, (_, i) => [1.9 + i, `00:${String((i + 1) * 6).padStart(2, '0')}`])];
  return (
    <div className="absolute left-[26px] top-[84px] h-[508px] w-[444px] rounded-[20px] bg-white/[0.04] p-[16px] ring-1 ring-white/8">
      <div className="flex items-center gap-[10px]">
        <Avatar initials="RK" size={36} index={6} />
        <div className="flex-1">
          <p className="text-[13px] font-semibold">+91 98220 41230</p>
          <p className="text-[10.5px] text-white/50">Inbound · Google Ads · Baner Heights</p>
        </div>
        <Swap
          items={[
            [0, <Chip key="r" color="#fbbf24">Ringing…</Chip>],
            [0.9, <Chip key="c" color="#4ade80">Connected</Chip>],
            [10.4, <Chip key="e" color="#a1a1aa">Call ended</Chip>],
          ]}
        />
        <span className="tnum w-[38px] text-right font-mono text-[11px] text-white/60">
          <Swap items={timer} />
        </span>
      </div>

      <div className="mt-[14px] flex items-center gap-[16px] rounded-[16px] bg-white/[0.04] px-[14px] py-[12px]">
        <Orb />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <p className="text-[12.5px] font-semibold">Riya · AI agent</p>
            <span className="text-[9.5px] text-white/45">EN · हिं · मरा</span>
          </div>
          <div className="mt-[4px]">
            <Waveform />
          </div>
        </div>
      </div>

      <Label className="mt-[16px] !text-white/40">Live transcript</Label>
      <div className="mt-[8px] h-[292px] overflow-hidden">
        <div className="space-y-[8px]">
          {TRANSCRIPT.map(([at, who, text]) => (
            <Anim
              key={at}
              k={pop(at, 11.3, 10)}
              className={`flex ${who === 'ai' ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[300px] rounded-[14px] px-[12px] py-[8px] text-[11.5px] leading-snug ${
                  who === 'ai' ? 'rounded-bl-[4px] bg-white/[0.07] text-white' : 'rounded-br-[4px] text-white'
                }`}
                style={who === 'ai' ? undefined : { background: ACCENT }}
              >
                <span className={`mb-[2px] block text-[9px] font-semibold uppercase tracking-[0.12em] ${who === 'ai' ? 'text-[#fb7185]' : 'text-white/70'}`}>
                  {who === 'ai' ? 'Riya · AI' : 'Caller'}
                </span>
                {text}
              </div>
            </Anim>
          ))}
        </div>
      </div>
    </div>
  );
}

function Lead() {
  return (
    <div className="absolute left-[486px] top-[84px] h-[246px] w-[315px] rounded-[20px] bg-white/[0.04] p-[16px] ring-1 ring-white/8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold">Lead · auto-filled</p>
          <p className="text-[10.5px] text-white/50">Extracted live from the call</p>
        </div>
        <Anim k={pop(6.8, 11.3, 6)}>
          <Chip color="#fb7185">🔥 Hot · 92</Chip>
        </Anim>
      </div>
      <div className="mt-[14px] grid grid-cols-2 gap-[8px]">
        {FIELDS.map(([label, value, at]) => (
          <div key={label} className="relative h-[46px] rounded-[12px] bg-white/[0.05] px-[10px] py-[7px]">
            <p className="text-[9px] uppercase tracking-[0.12em] text-white/40">{label}</p>
            <Anim k={[[0, 'opacity:.9'], [at, 'opacity:.9'], [at + 0.3, 'opacity:0'], [11.6, 'opacity:0'], [11.9, 'opacity:.9']]} className="mt-[6px] h-[9px] w-[70%] rounded-full bg-white/10" />
            <Anim k={pop(at, 11.3, 6)} className="absolute bottom-[7px] left-[10px] truncate text-[11.5px] font-semibold">
              {value}
            </Anim>
          </div>
        ))}
      </div>
    </div>
  );
}

function Actions() {
  return (
    <div className="absolute left-[486px] top-[344px] h-[248px] w-[315px] rounded-[20px] bg-white/[0.04] p-[16px] ring-1 ring-white/8">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">After the call</p>
        <span className="text-[10px] text-white/45">142 calls today · 0 missed</span>
      </div>
      <div className="mt-[12px] space-y-[7px]">
        {ACTIONS.map(([Icon, title, sub, at]) => (
          <Anim
            key={title}
            k={[[0, 'opacity:.32'], [at, 'opacity:.32'], [at + 0.3, 'opacity:1'], [11.3, 'opacity:1'], [11.7, 'opacity:.32']]}
            className="flex h-[42px] items-center gap-[10px] rounded-[12px] bg-white/[0.05] px-[10px]"
          >
            <span className="grid size-[28px] place-items-center rounded-[9px] bg-white/[0.07]">
              <Icon size={14} strokeWidth={2.2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11.5px] font-semibold">{title}</span>
              <span className="block truncate text-[9.5px] text-white/45">{sub}</span>
            </span>
            <span className="relative grid size-[18px] place-items-center rounded-full ring-1 ring-white/20">
              <Anim k={pop(at, 11.3, 0)} className="absolute inset-0 grid place-items-center rounded-full bg-[#4ade80] text-[10px] font-bold text-[#0a0a0b]">
                ✓
              </Anim>
            </span>
          </Anim>
        ))}
      </div>
    </div>
  );
}

export default function Voice() {
  return (
    <Frame bg="linear-gradient(160deg,#ffe4e9 0%,#fff2f4 55%,#ffe0e6 100%)" product={product}>
      <Window nav={[PhoneCall, Headphones, Workflow, Database, BarChart3, Settings]} active={0} accent={ACCENT} dark>
        <Top title="AI calling agent" sub="Riya · answering for Skyline Realty" dark>
          <span className="flex h-[38px] items-center gap-[7px] rounded-full bg-[#4ade80]/12 px-[14px] text-[11.5px] font-semibold text-[#4ade80]">
            <Anim
              k={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((t) => [t, t % 2 ? 'opacity:.35' : 'opacity:1'])}
              ease="ease-in-out"
              className="size-[7px] rounded-full bg-[#4ade80]"
            />
            Online 24/7
          </span>
          <BellButton dark />
          <UserChip name="Skyline Realty" initials="SR" index={3} dark />
        </Top>
        <LiveCall />
        <Lead />
        <Actions />
      </Window>

      <Toast
        dark
        at={8.4}
        icon={Phone}
        color="#4ade80"
        title="Site visit booked · Sat 11 AM"
        sub="Rohan K. · 2BHK, Baner · no human needed"
        className="left-[642px] top-[20px]"
      />
    </Frame>
  );
}
