import { BarChart3, Box, FileSpreadsheet, FolderOpen, Layers, MessageSquare, PenTool, Settings, Share2, Users } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import cutaway from '../assets/architecture-cutaway.jpg';
import { Anim, Avatar, BellButton, Chip, Cursor, draw, fade, Frame, INOUT, Label, pop, steps, Swap, Toast, Top, UserChip, Window } from '../kit.jsx';

const product = products.find((item) => item.id === 'architecture');
const ACCENT = product.accent;

const PLAN = [
  'M40,170 L40,330 L120,330 L120,350 L300,350 L300,300 L400,300 L400,240 L440,240 L440,60 L290,60 L290,20 L150,20 L150,90 L70,90 L70,170 Z',
  'M150,90 L210,90 L210,150',
  'M70,170 L160,170 L160,230',
  'M290,60 L290,190 L330,190',
  'M330,120 L440,120',
  'M290,190 L330,190 L330,240 L400,240',
];

const LABELS = [
  [92, 132, 'Bath'],
  [96, 260, 'Kitchen'],
  [222, 180, 'Dining'],
  [220, 290, 'Living'],
  [356, 92, 'Bed 1'],
  [362, 186, 'Bed 2'],
];

const PINS = [
  [138, 207, 4.2, 1],
  [221, 221, 4.6, 2],
  [267, 74, 5.0, 3],
];

const REVISIONS = [
  ['Rev A', '12 Nov', 'Concept layout', 'Closed'],
  ['Rev B', '24 Nov', 'Kitchen moved to west wall', 'Closed'],
];

const BOQ = [
  ['Vitrified tiles 600×600', '1,240 sq ft', '₹93,000', 8.1],
  ['Modular kitchen + island', '1 set', '₹3,40,000', 8.4],
  ['Wardrobes · laminate', '3 units', '₹2,25,000', 8.7],
  ['Electrical points', '64 nos', '₹38,400', 9.0],
];

function Viewer() {
  return (
    <div className="absolute left-[26px] top-[84px] h-[508px] w-[500px] overflow-hidden rounded-[20px] border border-line bg-white">
      <div className="flex h-[48px] items-center justify-between px-[14px]">
        <div className="relative flex rounded-[10px] bg-mist p-[3px] text-[11px] font-semibold">
          <Anim
            k={steps([[0, 'transform:translateX(0)'], [1.05, 'transform:translateX(76px)']], 0.35)}
            ease={INOUT}
            className="absolute left-[3px] top-[3px] h-[26px] w-[76px] rounded-[8px] bg-white shadow-sm"
          />
          {['Plan', '3D view', 'Elevations'].map((tab) => (
            <span key={tab} className="relative grid h-[26px] w-[76px] place-items-center">
              {tab}
            </span>
          ))}
        </div>
        <Swap
          className="justify-items-end"
          items={[
            [0, <Chip key="a" color="#6f7180">Rev C · awaiting client</Chip>],
            [6.9, <Chip key="b" color="#16a34a">Rev C · approved ✓</Chip>],
          ]}
        />
      </div>

      <div className="relative mx-[14px] h-[354px] overflow-hidden rounded-[16px] bg-[#f7f6f3]">
        <Anim
          k={[[0, 'opacity:1'], [1.15, 'opacity:1'], [1.6, 'opacity:0'], [11.6, 'opacity:0'], [11.9, 'opacity:1']]}
          className="absolute inset-0"
          style={{ backgroundImage: 'linear-gradient(#e9e6df 1px, transparent 1px), linear-gradient(90deg, #e9e6df 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        >
          <svg className="absolute left-[2px] top-[2px]" width="472" height="354" aria-hidden="true">
            {PLAN.map((d, i) => (
              <Anim
                key={d}
                as="path"
                k={draw(0.05 + i * 0.06, 0.8)}
                ease={INOUT}
                d={d}
                pathLength="1"
                fill="none"
                stroke="#2b2a27"
                strokeWidth={i === 0 ? 4 : 2.5}
                strokeLinejoin="round"
                strokeDasharray="1"
              />
            ))}
            {LABELS.map(([x, y, label]) => (
              <Anim key={label} as="text" k={fade(0.5)} x={x} y={y} textAnchor="middle" fontSize="11" fontWeight="600" fill="#6f7180">
                {label}
              </Anim>
            ))}
          </svg>
        </Anim>

        <Anim
          k={[
            [0, 'opacity:0;transform:scale(.92) rotate(-2deg)'],
            [1.15, 'opacity:0;transform:scale(.92) rotate(-2deg)'],
            [1.9, 'opacity:1;transform:scale(1) rotate(0deg)'],
            [11.3, 'opacity:1;transform:scale(1.03) rotate(0deg)'],
            [11.7, 'opacity:0;transform:scale(1.03) rotate(0deg)'],
          ]}
          ease={INOUT}
          className="absolute inset-0"
        >
          <img src={cutaway} alt="" className="size-full object-cover mix-blend-multiply" />
          {PINS.map(([x, y, at, n]) => (
            <Anim key={n} k={pop(at, 11.3, 10)} className="absolute" style={{ left: x - 13, top: y - 30 }}>
              <span className="grid size-[26px] place-items-center rounded-full rounded-bl-[4px] text-[11px] font-bold text-white shadow-[0_6px_14px_-4px_rgba(0,0,0,.4)]" style={{ background: ACCENT }}>
                {n}
              </span>
            </Anim>
          ))}
          <Anim k={pop(4.35, 11.3, 8)} className="absolute left-[16px] top-[222px] w-[176px] rounded-[12px] rounded-tl-[3px] bg-white p-[9px] text-[10.5px] shadow-[0_14px_30px_-14px_rgba(0,0,0,.45)]">
            <span className="flex items-center gap-[6px]">
              <Avatar initials="RK" size={18} index={1} />
              <b className="font-semibold">Mr. Kulkarni</b>
              <span className="text-muted">· client</span>
            </span>
            <span className="mt-[4px] block leading-snug">Can the island be 6 inches longer?</span>
            <Anim k={pop(5.5, 11.3, 4)} className="mt-[6px] block rounded-[8px] bg-mist px-[7px] py-[5px] leading-snug">
              <b className="font-semibold" style={{ color: ACCENT }}>Ar. Meera:</b> Done — updated in Rev C.
            </Anim>
          </Anim>
          <Anim
            k={[
              [0, 'opacity:0;transform:scale(1.6) rotate(-14deg)'],
              [6.8, 'opacity:0;transform:scale(1.6) rotate(-14deg)'],
              [7.15, 'opacity:1;transform:scale(1) rotate(-8deg)'],
              [11.3, 'opacity:1;transform:scale(1) rotate(-8deg)'],
              [11.6, 'opacity:0;transform:scale(1) rotate(-8deg)'],
            ]}
            ease="cubic-bezier(.2,1.4,.4,1)"
            className="absolute right-[18px] top-[18px] rounded-[10px] border-[2.5px] border-[#16a34a] bg-white/85 px-[12px] py-[6px] text-center text-[#16a34a]"
          >
            <span className="block text-[13px] font-bold uppercase tracking-[0.1em]">Approved</span>
            <span className="block text-[9px] font-semibold">Client e-sign · 07 Dec</span>
          </Anim>
        </Anim>
      </div>

      <div className="mx-[14px] mt-[12px] flex items-center justify-between">
        <div className="flex gap-[6px] text-[10.5px] font-semibold">
          {['Furniture', 'Electrical', 'Plumbing'].map((layer, i) => (
            <span key={layer} className={`flex items-center gap-[5px] rounded-full px-[10px] py-[5px] ${i === 0 ? 'bg-ink text-white' : 'bg-mist text-muted'}`}>
              <Layers size={11} /> {layer}
            </span>
          ))}
        </div>
        <span className="text-[10.5px] text-muted">2BHK · 1,050 sq ft</span>
      </div>
    </div>
  );
}

function Revisions() {
  return (
    <div className="absolute left-[540px] top-[84px] h-[206px] w-[261px] rounded-[18px] bg-mist p-[14px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">Revisions</p>
        <span className="flex items-center gap-[4px] text-[10.5px] text-muted">
          <MessageSquare size={11} />
          <Swap items={[[0, '0 open'], [4.35, '1 open'], [5.5, '0 open']]} />
        </span>
      </div>
      <div className="mt-[10px] space-y-[6px]">
        {REVISIONS.map(([rev, date, note]) => (
          <div key={rev} className="rounded-[11px] bg-white/60 px-[10px] py-[7px] text-[10.5px] text-muted">
            <span className="font-semibold text-ink">{rev}</span> · {date}
            <span className="block truncate">{note}</span>
          </div>
        ))}
        <div className="rounded-[11px] bg-white px-[10px] py-[7px] text-[10.5px] shadow-sm ring-1" style={{ '--tw-ring-color': `${ACCENT}55` }}>
          <div className="flex items-center justify-between">
            <span>
              <span className="font-semibold">Rev C</span> <span className="text-muted">· 05 Dec</span>
            </span>
            <Swap
              className="justify-items-end"
              items={[
                [0, <Chip key="a" color="#d97706">Awaiting</Chip>],
                [6.9, <Chip key="b" color="#16a34a">Approved</Chip>],
              ]}
            />
          </div>
          <span className="block text-muted">Longer island · wardrobe in Bed 2</span>
        </div>
      </div>
    </div>
  );
}

function Estimate() {
  return (
    <div className="absolute left-[540px] top-[304px] h-[288px] w-[261px] rounded-[18px] border border-line p-[14px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">BOQ & estimate</p>
        <Label>Auto from Rev C</Label>
      </div>
      <div className="mt-[10px] space-y-[5px]">
        {BOQ.map(([item, qty, amount, at]) => (
          <Anim key={item} k={pop(at, 11.3, 6)} className="flex h-[36px] items-center justify-between gap-[8px] rounded-[10px] bg-mist px-[9px]">
            <span className="min-w-0">
              <span className="block truncate text-[10.5px] font-semibold leading-tight">{item}</span>
              <span className="block text-[9px] leading-tight text-muted">{qty}</span>
            </span>
            <span className="tnum text-[10.5px] font-semibold">{amount}</span>
          </Anim>
        ))}
      </div>
      <div className="absolute inset-x-[14px] bottom-[14px]">
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] text-muted">Estimate</span>
          <span className="tnum text-[18px] font-semibold tracking-[-0.03em]">
            <Swap items={[[0, '₹0'], [8.1, '₹93,000'], [8.4, '₹4,33,000'], [8.7, '₹6,58,000'], [9.0, '₹6,96,400']]} />
          </span>
        </div>
        <Swap
          className="mt-[6px] w-full"
          items={[
            [0, <span key="a" className="flex h-[32px] w-[233px] items-center justify-center gap-[6px] rounded-[10px] bg-ink text-[11px] font-semibold text-white"><Share2 size={12} /> Send estimate to client</span>],
            [9.8, <span key="b" className="flex h-[32px] w-[233px] items-center justify-center rounded-[10px] text-[11px] font-semibold text-white" style={{ background: '#16a34a' }}>✓ Sent · PDF + Excel</span>],
          ]}
        />
      </div>
    </div>
  );
}

export default function Architecture() {
  return (
    <Frame bg="linear-gradient(160deg,#f5ecdc 0%,#fbf7ef 55%,#f1e6d2 100%)" product={product}>
      <Window nav={[FolderOpen, PenTool, Box, Users, FileSpreadsheet, BarChart3, Settings]} active={2} accent={ACCENT}>
        <Top title="Kulkarni Residence" sub="Studio Aakar · 2BHK interiors · Kothrud">
          <span className="flex -space-x-[5px]">
            {['MK', 'RK', 'AS'].map((initials, i) => (
              <Avatar key={initials} initials={initials} size={30} index={i + 2} className="ring-2 ring-white" />
            ))}
          </span>
          <span className="flex h-[38px] items-center gap-[7px] rounded-full bg-ink px-[16px] text-[12px] font-semibold text-white">
            <Share2 size={13} /> Share with client
          </span>
          <BellButton />
          <UserChip name="Ar. Meera" initials="MK" index={2} />
        </Top>
        <Viewer />
        <Revisions />
        <Estimate />
      </Window>

      <Toast at={7.2} out={9.6} icon={PenTool} color="#16a34a" title="Client approved Rev C" sub="E-signed from the shared link · no meeting needed" className="left-[560px] top-[22px]" />

      <Cursor
        path={[
          [0.2, 520, 700],
          [0.85, 262, 151],
          [1.4, 262, 151],
          [2.6, 420, 420],
          [7.6, 420, 420],
          [8.0, 360, 520],
        ]}
        clicks={[[1.0, 262, 151]]}
      />
    </Frame>
  );
}
