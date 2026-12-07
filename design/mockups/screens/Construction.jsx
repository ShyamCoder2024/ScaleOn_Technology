import { AlertTriangle, BarChart3, Building2, Camera, ClipboardList, HardHat, IndianRupee, Package, Settings, Users } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import building from '../assets/construction-building.jpg';
import { Anim, BellButton, Chip, Cursor, Frame, grow, Label, pop, Ring, SearchBox, Swap, Toast, Top, UserChip, Window } from '../kit.jsx';

const product = products.find((item) => item.id === 'construction');
const ACCENT = product.accent;
const DEEP = '#b45309';

const SITES = [
  ['Skyline Residency · Tower B', 72, true],
  ['Green Villas · Phase 2', 45],
  ['City Mall annex', 88],
  ['Chakan warehouse', 20],
];

const SPOTS = [
  [221, 115, 0.6, 'Roof slab', 'Casting today'],
  [251, 210, 1.0, 'Facade', '80% · 2 days ahead'],
  [186, 293, 1.4, 'Ground floor', 'MEP in progress'],
];

const SPEND = [
  [62, 58],
  [70, 66],
  [78, 80],
  [74, 71],
  [86, 84],
  [90, 88],
];

function Site() {
  return (
    <div className="absolute left-[26px] top-[84px] h-[508px] w-[420px] overflow-hidden rounded-[20px] border border-line bg-white">
      <div className="flex items-center justify-between px-[16px] pt-[14px]">
        <div>
          <p className="text-[13px] font-semibold">Skyline Residency · Tower B</p>
          <p className="text-[10.5px] text-muted">Baner, Pune · G+6 residential</p>
        </div>
        <Chip color={DEEP}>Floor 6 of 7</Chip>
      </div>
      <div className="relative mx-[16px] mt-[6px] h-[291px]">
        <Anim
          as="img"
          src={building}
          alt=""
          k={[
            [0, 'transform:scale(1.04) translateY(6px)'],
            [11.6, 'transform:scale(1) translateY(0)'],
          ]}
          ease="linear"
          className="size-full object-contain mix-blend-multiply"
        />
        {SPOTS.map(([x, y, at, title, sub]) => (
          <Anim key={title} k={pop(at, 11.3, 0)} className="absolute" style={{ left: x - 16, top: y - 66 - 6 }}>
            <span className="relative grid size-[18px] place-items-center">
              <Anim
                k={[0, 1.4, 2.8, 4.2, 5.6, 7, 8.4, 9.8, 11.2].flatMap((t) => [
                  [t, 'opacity:.6;transform:scale(1)'],
                  [t + 1.3, 'opacity:0;transform:scale(2.4)'],
                ])}
                ease="ease-out"
                className="absolute inset-0 rounded-full"
                style={{ background: ACCENT }}
              />
              <span className="relative size-[10px] rounded-full ring-[3px] ring-white" style={{ background: DEEP }} />
            </span>
            <span className="absolute left-[24px] top-[-4px] whitespace-nowrap rounded-[9px] bg-white/95 px-[8px] py-[4px] text-[10px] shadow-[0_8px_20px_-10px_rgba(0,0,0,.35)] ring-1 ring-black/5">
              <b className="font-semibold">{title}</b> <span className="text-muted">· {sub}</span>
            </span>
          </Anim>
        ))}
      </div>
      <div className="mx-[16px] mt-[8px] grid grid-cols-3 gap-[8px]">
        <div className="flex items-center gap-[8px] rounded-[14px] bg-white p-[8px] ring-1 ring-line">
          <Ring value={0.72} size={46} stroke={5} color={ACCENT} at={0.4}>
            <span className="tnum text-[11px] font-semibold">72%</span>
          </Ring>
          <span className="text-[10px] leading-tight text-muted">
            Overall
            <br />
            progress
          </span>
        </div>
        <div className="rounded-[14px] bg-white p-[9px] ring-1 ring-line">
          <Label>Schedule</Label>
          <p className="mt-[5px] text-[12px] font-semibold text-[#16a34a]">4 days ahead</p>
        </div>
        <div className="rounded-[14px] bg-white p-[9px] ring-1 ring-line">
          <Label>Handover</Label>
          <p className="mt-[5px] text-[12px] font-semibold">Mar 2027</p>
        </div>
      </div>
      <div className="mx-[16px] mt-[8px] flex items-center justify-between rounded-[14px] bg-ink px-[12px] py-[9px] text-[10.5px] text-white">
        <span className="flex items-center gap-[6px]">
          <HardHat size={13} style={{ color: ACCENT }} /> 48 workers on site today
        </span>
        <span className="text-white/50">Attendance via app</span>
      </div>
    </div>
  );
}

function Sites() {
  return (
    <div className="absolute left-[460px] top-[84px] h-[178px] w-[341px] rounded-[18px] bg-mist p-[14px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">All sites</p>
        <Label>4 active</Label>
      </div>
      <div className="mt-[8px] space-y-[5px]">
        {SITES.map(([name, pct, active], i) => (
          <div key={name} className={`flex h-[29px] items-center gap-[10px] rounded-[9px] px-[9px] text-[11px] ${active ? 'bg-white shadow-sm' : ''}`}>
            <span className={`w-[150px] truncate ${active ? 'font-semibold' : ''}`}>{name}</span>
            <span className="h-[5px] flex-1 overflow-hidden rounded-full bg-black/[0.06]">
              <Anim k={grow(0.3 + i * 0.12, 0.9, 11.3, 'X')} className="block h-full origin-left rounded-full" style={{ width: `${pct}%`, background: ACCENT }} />
            </span>
            <span className="tnum w-[28px] text-right font-semibold">{pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Budget() {
  return (
    <div className="absolute left-[460px] top-[276px] h-[176px] w-[341px] rounded-[18px] border border-line p-[14px]">
      <div className="flex items-start justify-between">
        <div>
          <Label>Budget · Tower B</Label>
          <p className="tnum mt-[5px] text-[18px] font-semibold tracking-[-0.03em]">
            <Swap items={[[0, '₹14.2 Cr'], [5.0, '₹14.3 Cr']]} />
            <span className="text-[11px] font-normal text-muted"> of ₹19.5 Cr</span>
          </p>
        </div>
        <Chip color="#16a34a">2% under plan</Chip>
      </div>
      <div className="mt-[10px] flex h-[62px] items-end gap-[10px]">
        {SPEND.map(([planned, actual], i) => (
          <div key={i} className="flex h-full flex-1 items-end gap-[3px]">
            <Anim k={grow(4.1 + i * 0.08, 0.7)} className="flex-1 origin-bottom rounded-t-[4px] bg-black/[0.08]" style={{ height: `${planned}%` }} />
            <Anim k={grow(4.2 + i * 0.08, 0.7)} className="flex-1 origin-bottom rounded-t-[4px]" style={{ height: `${actual}%`, background: ACCENT }} />
          </div>
        ))}
      </div>
      <div className="mt-[5px] flex justify-between text-[9px] text-muted">
        {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => (
          <span key={month} className="flex-1 text-center">
            {month}
          </span>
        ))}
      </div>
    </div>
  );
}

function Report() {
  return (
    <div className="absolute left-[460px] top-[466px] h-[126px] w-[341px] overflow-hidden rounded-[18px] bg-mist p-[12px]">
      <Anim k={pop(5.3, 7.9, 8)} className="absolute inset-[12px] flex items-center gap-[10px] rounded-[12px] bg-[#fff7ed] p-[10px] ring-1 ring-[#fed7aa]">
        <span className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-[#fed7aa] text-[#c2410c]">
          <AlertTriangle size={16} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[11.5px] font-semibold">Cement · 2 days of stock left</span>
          <span className="block text-[10px] text-muted">340 bags · usage 170 / day</span>
          <span className="mt-[5px] inline-block rounded-full bg-white px-[8px] py-[2px] text-[9.5px] font-semibold text-[#c2410c]">PO-2231 raised to UltraBuild Suppliers</span>
        </span>
      </Anim>
      <Anim k={pop(8.1, 11.3, 8)} className="absolute inset-[12px] flex gap-[10px]">
        <img src={building} alt="" className="h-full w-[92px] rounded-[10px] bg-white object-cover object-top" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <p className="text-[11.5px] font-semibold">Daily report · 07 Dec</p>
            <Camera size={12} className="text-muted" />
          </div>
          <div className="mt-[4px] space-y-[2px] text-[10px]">
            {[
              ['6th floor slab cast', 8.4],
              ['Facade panels · 24 fixed', 8.7],
              ['1 safety issue resolved', 9.0],
            ].map(([line, at]) => (
              <Anim key={line} k={pop(at, 11.3, 4)} className="flex items-center gap-[5px]">
                <span className="text-[#16a34a]">✓</span> {line}
              </Anim>
            ))}
          </div>
          <Anim k={pop(9.5, 11.3, 4)} className="mt-[5px]">
            <Chip color={DEEP}>Shared with client & PM</Chip>
          </Anim>
        </div>
      </Anim>
    </div>
  );
}

export default function Construction() {
  return (
    <Frame bg="linear-gradient(160deg,#fef3c7 0%,#fffbeb 55%,#fdecc0 100%)" product={product}>
      <Window nav={[Building2, ClipboardList, Package, IndianRupee, Users, BarChart3, Settings]} active={0} accent={ACCENT}>
        <Top title="Projects" sub="Vastu Builders · 4 active sites">
          <SearchBox placeholder="Search sites, POs…" width={180} />
          <BellButton />
          <UserChip name="Er. Patil" initials="SP" index={0} />
        </Top>
        <Site />
        <Sites />
        <Budget />
        <Report />
      </Window>

      <Toast at={5.6} out={7.9} icon={Package} color={DEEP} title="Material reorder raised" sub="Before work stops on site" className="left-[620px] top-[22px]" />
      <Toast at={9.8} icon={Camera} color={DEEP} title="Site report sent automatically" sub="With photos, from the supervisor’s phone" className="left-[150px] top-[604px]" />

      <Cursor
        path={[
          [0.3, 600, 700],
          [2.0, 395, 342],
          [3.2, 395, 342],
          [4.4, 760, 420],
          [6.4, 760, 420],
        ]}
      />
    </Frame>
  );
}
