import { Activity, BarChart3, BedDouble, CalendarClock, FlaskConical, Pill, Receipt, Settings, Stethoscope, Users } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import { Anim, BellButton, Chip, Cursor, draw, Frame, INOUT, Label, pop, SearchBox, steps, Swap, Toast, Top, UserChip, Window } from '../kit.jsx';

const product = products.find((item) => item.id === 'hospital');
const ACCENT = product.accent;

const DOCTORS = [
  ['Dr. Mehta', 'Cardiology', 'R3', 6],
  ['Dr. Iyer', 'Orthopaedics', 'R5', 4],
  ['Dr. Khan', 'Paediatrics', 'R7', 9],
];

const WARDS = [
  ['ICU', 'oooofxoo'],
  ['General A', 'ooofoocf'],
  ['Private', 'ofoooxoo'],
];

const BED = {
  o: `background:${ACCENT};color:#fff`,
  f: 'background:#f4f5f7;color:#9a9ca8',
  c: 'background:#fde68a;color:#92400e',
  x: 'background:#f4f5f7;color:#9a9ca8',
};

const JOURNEY = [
  [Stethoscope, 'Consultation', 7.9],
  [Pill, 'Prescription', 8.4],
  [FlaskConical, 'Lab report', 8.9],
  [Pill, 'Pharmacy', 9.4],
  [Receipt, 'Billing', 9.9],
];

function Opd() {
  return (
    <div className="absolute left-[26px] top-[84px] h-[272px] w-[374px] rounded-[18px] border border-line p-[16px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">OPD queue</p>
        <Chip color="#0369a1">Avg. wait 14 min</Chip>
      </div>
      <div className="mt-[12px] flex items-center justify-between rounded-[16px] px-[16px] py-[12px] text-white" style={{ background: `linear-gradient(120deg, ${ACCENT}, #0284c7)` }}>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/70">Now serving · Room 3</p>
          <p className="tnum mt-[2px] text-[34px] font-semibold leading-none tracking-[-0.04em]">
            <Swap items={[[0, 'A-23'], [1.6, 'A-24'], [3.0, 'A-25']]} />
          </p>
        </div>
        <div className="text-right text-[11px]">
          <p className="font-semibold">Dr. Mehta</p>
          <p className="text-white/70">Next: Sunita K.</p>
        </div>
      </div>
      <div className="mt-[10px] space-y-[6px]">
        {DOCTORS.map(([name, dept, room, waiting], i) => (
          <div key={name} className="flex h-[38px] items-center gap-[10px] rounded-[11px] bg-mist px-[10px] text-[11.5px]">
            <span className="grid size-[24px] place-items-center rounded-[8px] bg-white text-[9.5px] font-bold">{room}</span>
            <span className="flex-1">
              <span className="font-semibold">{name}</span> <span className="text-muted">· {dept}</span>
            </span>
            <span className="tnum text-[10.5px] text-muted">
              <Swap items={i === 0 ? [[0, `${waiting} waiting`], [1.6, '5 waiting'], [3.0, '4 waiting']] : [[0, `${waiting} waiting`]]} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Beds() {
  return (
    <div className="absolute left-[414px] top-[84px] h-[272px] w-[387px] rounded-[18px] border border-line p-[16px]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold">Beds · live</p>
          <p className="text-[10.5px] text-muted">
            <Swap items={[[0, '19 of 24 occupied'], [5.0, '20 of 24 occupied']]} />
          </p>
        </div>
        <span className="flex gap-[10px] text-[9.5px] text-muted">
          <span className="flex items-center gap-[4px]">
            <span className="size-[7px] rounded-[2px]" style={{ background: ACCENT }} />
            Occupied
          </span>
          <span className="flex items-center gap-[4px]">
            <span className="size-[7px] rounded-[2px] bg-[#fde68a]" />
            Cleaning
          </span>
        </span>
      </div>
      <div className="mt-[12px] space-y-[10px]">
        {WARDS.map(([ward, beds], w) => (
          <div key={ward}>
            <Label>{ward}</Label>
            <div className="mt-[5px] flex gap-[6px]">
              {[...beds].map((state, b) => {
                const target = w === 0 && b === 4;
                const label = `${ward[0]}${String(b + 1).padStart(2, '0')}`;
                return target ? (
                  <Anim
                    key={b}
                    k={steps([[0, BED.f], [4.5, 'background:#e0f2fe;color:#0369a1'], [5.0, BED.o]], 0.3)}
                    className="relative grid h-[30px] w-[37px] place-items-center rounded-[8px] text-[9px] font-semibold"
                  >
                    <Anim k={pop(4.4, 11.3, 0)} className="absolute -inset-[3px] rounded-[10px] border-2" style={{ borderColor: '#0369a1' }} />
                    {label}
                  </Anim>
                ) : (
                  <span
                    key={b}
                    className="grid h-[30px] w-[37px] place-items-center rounded-[8px] text-[9px] font-semibold"
                    style={Object.fromEntries(BED[state].split(';').map((rule) => rule.split(':')))}
                  >
                    {label}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Journey() {
  return (
    <div className="absolute left-[26px] top-[370px] h-[222px] w-[775px] rounded-[18px] bg-mist p-[16px]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold">Ramesh Patil · 58 · UHID 20417</p>
          <p className="text-[10.5px] text-muted">One record from consultation to discharge</p>
        </div>
        <Chip color="#0369a1">Cashless · Star Health</Chip>
      </div>

      <div className="relative mt-[16px] h-[48px]">
        <svg className="absolute left-[24px] top-[17px]" width="695" height="4" aria-hidden="true">
          <line x1="0" y1="2" x2="695" y2="2" stroke="#dfe2e8" strokeWidth="3" strokeLinecap="round" />
          <Anim as="line" k={draw(7.9, 2.2)} ease={INOUT} x1="0" y1="2" x2="695" y2="2" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" pathLength="1" style={{ strokeDasharray: 1 }} />
        </svg>
        <div className="relative flex justify-between">
          {JOURNEY.map(([Icon, label, at]) => (
            <div key={label} className="flex w-[90px] flex-col items-center">
              <Anim
                k={steps([[0, 'background:#fff;color:#9a9ca8'], [at, `background:${ACCENT};color:#fff`]], 0.3)}
                className="grid size-[36px] place-items-center rounded-full ring-4 ring-mist"
              >
                <Icon size={15} strokeWidth={2.2} />
              </Anim>
              <span className="mt-[5px] text-[10px] font-semibold">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[22px] grid grid-cols-3 gap-[10px]">
        <Anim k={pop(8.4, 11.3, 10)} className="rounded-[14px] bg-white p-[11px]">
          <Label>Rx · Dr. Mehta</Label>
          <p className="mt-[5px] text-[11.5px] font-semibold">Atorvastatin 10 mg</p>
          <p className="text-[10.5px] text-muted">1-0-1 · after food · 30 days</p>
        </Anim>
        <Anim k={pop(8.9, 11.3, 10)} className="rounded-[14px] bg-white p-[11px]">
          <Label>Lab · Lipid profile</Label>
          <p className="mt-[5px] text-[11.5px] font-semibold">
            LDL 162 mg/dL <span className="text-[#e11d48]">↑</span>
          </p>
          <p className="text-[10.5px] text-muted">Report shared on WhatsApp</p>
        </Anim>
        <Anim k={pop(9.9, 11.3, 10)} className="rounded-[14px] bg-white p-[11px]">
          <Label>Final bill</Label>
          <p className="tnum mt-[5px] text-[11.5px] font-semibold">₹12,480 · approved</p>
          <p className="text-[10.5px] text-muted">Insurer pays ₹11,230 directly</p>
        </Anim>
      </div>
    </div>
  );
}

export default function Hospital() {
  return (
    <Frame bg="linear-gradient(160deg,#dff3fd 0%,#f0f9ff 55%,#dcf0fb 100%)" product={product}>
      <Window nav={[Activity, CalendarClock, BedDouble, Users, FlaskConical, BarChart3, Settings]} active={0} accent={ACCENT}>
        <Top title="Hospital command centre" sub="Sanjeevani Multispeciality · Pune">
          <SearchBox placeholder="Search patients, UHID…" width={196} />
          <BellButton />
          <UserChip name="Dr. Mehta" initials="AM" index={1} />
        </Top>
        <Opd />
        <Beds />
        <Journey />
      </Window>

      <Toast at={1.0} out={3.8} icon={CalendarClock} color={ACCENT} title="New appointment · token A-31" sub="Booked on WhatsApp · Dr. Mehta, 11:40 AM" className="left-[300px] top-[396px]" />
      <Toast at={5.2} out={7.7} icon={BedDouble} color="#0369a1" title="Admitted · Ramesh Patil → ICU-05" sub="Bed allotted, nursing team notified" className="left-[560px] top-[372px]" />

      <Cursor
        path={[
          [0.3, 600, 700],
          [3.4, 640, 560],
          [4.2, 728, 220],
          [4.7, 728, 220],
          [6.2, 700, 470],
          [7.4, 700, 470],
        ]}
        clicks={[[4.35, 728, 220]]}
      />
    </Frame>
  );
}
