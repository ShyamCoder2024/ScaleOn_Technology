import { BarChart3, BookOpen, Bus, CalendarCheck, FileText, GraduationCap, IndianRupee, MessageCircle, Send, Settings, Sparkles } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import { Anim, BellButton, Chip, Cursor, Frame, grow, pop, Ring, SearchBox, steps, Swap, Toast, Top, UserChip, Window } from '../kit.jsx';

const product = products.find((item) => item.id === 'school');
const ACCENT = product.accent;

const NAMES = ['AG', 'RK', 'SM', 'PV', 'NS', 'AK', 'DJ', 'MT', 'IS', 'KB', 'VR', 'TP', 'HN', 'YD', 'ZA', 'LC', 'OB', 'EG', 'FW', 'UQ', 'BM', 'CR', 'JX', 'WL'];
const ABSENT = new Set([7, 18]);

const DUES = [
  ['Aditya Verma', '7-B', '₹15,000', 6.2],
  ['Sara Khan', '5-A', '₹12,500'],
  ['Vihaan Rao', '9-C', '₹15,000'],
];

const CLASSES = [
  ['Class 6', 142],
  ['Class 7', 156],
  ['Class 8', 149],
  ['Class 9', 138],
];

const MARKS = [
  ['English', 92, 'A1'],
  ['Mathematics', 96, 'A1'],
  ['Science', 94, 'A1'],
  ['Social studies', 88, 'A2'],
];

function Attendance() {
  return (
    <div className="absolute left-[26px] top-[84px] h-[272px] w-[374px] rounded-[18px] border border-line p-[16px]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold">Class 7-B · Attendance</p>
          <p className="text-[10.5px] text-muted">Mrs. Rao · Mon, 8:02 AM</p>
        </div>
        <Ring value={22 / 24} size={50} stroke={6} color={ACCENT} at={2.6}>
          <span className="tnum text-[11px] font-semibold">
            <Swap items={[[0, '0'], [2.8, '22']]} />
          </span>
        </Ring>
      </div>
      <div className="mt-[10px] grid grid-cols-6 gap-[8px]">
        {NAMES.map((initials, i) => {
          const at = 0.6 + i * 0.08;
          const absent = ABSENT.has(i);
          const on = absent ? 'background:#fef3c7;color:#b45309' : `background:${ACCENT}1a;color:#be185d`;
          return (
            <Anim
              key={initials}
              k={steps([[0, 'background:#f4f5f7;color:#9a9ca8'], [at, on]], 0.25)}
              className="flex h-[40px] flex-col items-center justify-center rounded-[11px] text-[10px] font-semibold"
            >
              {initials}
              <span className="text-[8.5px] font-bold">
                <Swap items={[[0, `${i + 1}`], [at, absent ? 'A' : 'P']]} />
              </span>
            </Anim>
          );
        })}
      </div>
    </div>
  );
}

function Fees() {
  return (
    <div className="absolute left-[414px] top-[84px] h-[272px] w-[387px] rounded-[18px] border border-line p-[16px]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold">Fees · Term 2</p>
          <p className="text-[10.5px] text-muted">Online via UPI, cards & netbanking</p>
        </div>
        <span className="flex h-[30px] items-center gap-[6px] rounded-full bg-ink px-[12px] text-[11px] font-semibold text-white">
          <Send size={12} strokeWidth={2.4} />
          Send reminders
        </span>
      </div>
      <div className="mt-[12px] flex items-end justify-between">
        <p className="tnum text-[24px] font-semibold tracking-[-0.04em]">
          <Swap items={[[0, '₹18,42,500'], [6.2, '₹18,57,500']]} />
        </p>
        <p className="pb-[4px] text-[10.5px] text-muted">of ₹21,60,000</p>
      </div>
      <div className="mt-[6px] h-[7px] overflow-hidden rounded-full bg-mist">
        <Anim
          k={steps([[0, 'transform:scaleX(0)'], [0.4, 'transform:scaleX(.853)'], [6.2, 'transform:scaleX(.86)']], 0.9)}
          className="h-full origin-left rounded-full"
          style={{ background: ACCENT }}
        />
      </div>
      <div className="mt-[12px] space-y-[6px]">
        {DUES.map(([name, cls, amount, paidAt], i) => (
          <div key={name} className="flex h-[38px] items-center gap-[10px] rounded-[11px] bg-mist px-[10px] text-[11.5px]">
            <span className="flex-1 font-semibold">
              {name} <span className="font-normal text-muted">· {cls}</span>
            </span>
            <span className="tnum font-semibold">{amount}</span>
            <span className="w-[92px] text-right">
              <Swap
                items={[
                  [0, <Chip key="d" color="#e11d48">Due</Chip>],
                  [4.8 + i * 0.15, <Chip key="r" color="#d97706">Reminded</Chip>],
                  ...(paidAt ? [[paidAt, <Chip key="p" color="#16a34a">Paid · UPI</Chip>]] : []),
                ]}
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportProgress() {
  return (
    <div className="absolute left-[26px] top-[370px] h-[222px] w-[374px] rounded-[18px] bg-mist p-[16px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">Report cards · Term 1</p>
        <span className="flex h-[30px] items-center gap-[6px] rounded-full px-[12px] text-[11px] font-semibold text-white" style={{ background: ACCENT }}>
          <Sparkles size={12} strokeWidth={2.4} />
          Generate all
        </span>
      </div>
      <div className="mt-[16px] space-y-[13px]">
        {CLASSES.map(([name, total], i) => {
          const at = 8.1 + i * 0.25;
          return (
            <div key={name}>
              <div className="flex justify-between text-[11px]">
                <span className="font-semibold">{name}</span>
                <span className="tnum text-muted">
                  <Swap items={[[0, `0/${total}`], [at + 0.4, `${Math.round(total / 2)}/${total}`], [at + 0.9, `${total}/${total}`]]} />
                </span>
              </div>
              <div className="mt-[5px] h-[6px] overflow-hidden rounded-full bg-white">
                <Anim k={grow(at, 1.0, 11.3, 'X')} className="h-full origin-left rounded-full" style={{ background: ACCENT }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReportCard() {
  return (
    <div className="absolute left-[414px] top-[370px] h-[222px] w-[387px] overflow-hidden rounded-[18px] border border-line">
      <Anim
        k={[[0, 'opacity:1'], [8.6, 'opacity:1'], [8.9, 'opacity:0'], [11.6, 'opacity:0'], [11.9, 'opacity:1']]}
        className="absolute inset-0 grid place-items-center text-center"
      >
        <div>
          <FileText size={22} className="mx-auto text-muted" />
          <p className="mt-[8px] text-[12px] font-semibold">585 report cards ready to generate</p>
          <p className="mt-[2px] text-[10.5px] text-muted">Marks, attendance & remarks pulled automatically</p>
        </div>
      </Anim>
      <Anim k={pop(8.7, 11.3, 16)} className="absolute inset-0 p-[14px]">
        <div className="flex items-center gap-[10px]">
          <span className="grid size-[34px] place-items-center rounded-[10px] text-white" style={{ background: ACCENT }}>
            <GraduationCap size={18} />
          </span>
          <div className="flex-1">
            <p className="text-[12px] font-semibold">Ananya Gupta · 7-B · Roll 1</p>
            <p className="text-[10px] text-muted">Progress report · Term 1 · Attendance 97%</p>
          </div>
          <span className="rounded-[10px] bg-ink px-[10px] py-[6px] text-center text-white">
            <span className="block text-[13px] font-semibold leading-none">A1</span>
            <span className="tnum block text-[8.5px] text-white/60">93.5%</span>
          </span>
        </div>
        <div className="mt-[10px] space-y-[5px]">
          {MARKS.map(([subject, mark, grade], i) => (
            <div key={subject} className="flex items-center gap-[10px] text-[11px]">
              <span className="w-[92px] text-muted">{subject}</span>
              <span className="h-[6px] flex-1 overflow-hidden rounded-full bg-mist">
                <Anim k={grow(9.0 + i * 0.1, 0.8, 11.3, 'X')} className="block h-full origin-left rounded-full" style={{ width: `${mark}%`, background: `${ACCENT}aa` }} />
              </span>
              <span className="tnum w-[22px] text-right font-semibold">{mark}</span>
              <span className="w-[20px] text-right font-semibold" style={{ color: ACCENT }}>
                {grade}
              </span>
            </div>
          ))}
        </div>
        <Anim k={pop(9.8, 11.3, 6)} className="mt-[12px]">
          <Chip color="#16a34a">
            <MessageCircle size={11} strokeWidth={2.4} /> Shared with parents on WhatsApp
          </Chip>
        </Anim>
      </Anim>
    </div>
  );
}

export default function School() {
  return (
    <Frame bg="linear-gradient(160deg,#ffe4f2 0%,#fff2f8 55%,#fde2ef 100%)" product={product}>
      <Window nav={[CalendarCheck, GraduationCap, IndianRupee, BookOpen, Bus, BarChart3, Settings]} active={0} accent={ACCENT}>
        <Top title="School overview" sub="Greenfield Public School · 2026–27">
          <SearchBox placeholder="Search students…" width={180} />
          <BellButton />
          <UserChip name="Principal" initials="DS" index={0} />
        </Top>
        <Attendance />
        <Fees />
        <ReportProgress />
        <ReportCard />
      </Window>

      <Toast at={3.2} out={5.6} icon={MessageCircle} color="#e11d48" title="Absence alert sent to 2 parents" sub="Class 7-B · automatically at 8:05 AM" className="left-[150px] top-[396px]" />
      <Toast at={6.3} out={8.4} icon={IndianRupee} color="#16a34a" title="₹15,000 received · Aditya Verma" sub="Paid from the WhatsApp reminder link" className="left-[560px] top-[396px]" />

      <Cursor
        path={[
          [0.3, 600, 700],
          [3.6, 700, 460],
          [4.3, 835, 157],
          [4.8, 835, 157],
          [7.3, 600, 380],
          [7.8, 440, 440],
          [8.4, 440, 440],
          [9.4, 520, 520],
        ]}
        clicks={[
          [4.45, 835, 157],
          [7.95, 440, 440],
        ]}
      />
    </Frame>
  );
}
