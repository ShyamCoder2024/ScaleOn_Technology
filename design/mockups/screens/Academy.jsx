import { BarChart3, BookOpen, CalendarDays, FileCheck2, MessageCircle, Mic, Settings, Sparkles, Users, Video } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import teacher from '../assets/academy-teacher.jpg';
import {
  Anim,
  Avatar,
  BellButton,
  Chip,
  Cursor,
  Frame,
  grow,
  Label,
  pop,
  Ring,
  SearchBox,
  Swap,
  Toast,
  Top,
  UserChip,
  Window,
} from '../kit.jsx';

const product = products.find((item) => item.id === 'academy');
const ACCENT = product.accent;

const BATCHES = [
  ['JEE 2027 · Physics', '9:00 AM', '#2a82ee', true],
  ['NEET · Biology', '11:30 AM', '#16a34a'],
  ['Class 10 · Maths', '4:00 PM', '#f59e0b'],
  ['Class 12 · Chemistry', '6:00 PM', '#a855f7'],
];

const QUESTIONS = [
  ['A ball is projected at 30° with 20 m/s. Find its range.', 'Medium'],
  ['Time of flight when the angle doubles?', 'Easy'],
  ['Max height for u = 15 m/s at 60°.', 'Medium'],
  ['Two projectiles, same range — compare angles.', 'Hard'],
];

const LEVEL = { Easy: '#16a34a', Medium: '#d97706', Hard: '#e11d48' };
const SCORES = [18, 34, 62, 88, 70, 40];

function LiveClass() {
  return (
    <div className="absolute left-[26px] top-[84px] h-[286px] w-[510px] overflow-hidden rounded-[20px] bg-ink">
      <Anim
        as="img"
        src={teacher}
        alt=""
        k={[
          [0, 'transform:scale(1.08)'],
          [11.6, 'transform:scale(1)'],
        ]}
        ease="linear"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 h-[110px] bg-gradient-to-t from-black/70 to-transparent" />

      <div className="absolute left-[14px] top-[14px] flex items-center gap-[6px]">
        <span className="flex items-center gap-[6px] rounded-full bg-[#e11d48] px-[10px] py-[5px] text-[10.5px] font-bold text-white">
          <Anim
            k={[
              [0, 'opacity:1'],
              [0.5, 'opacity:.3'],
              [1, 'opacity:1'],
              [1.5, 'opacity:.3'],
              [2, 'opacity:1'],
            ]}
            className="size-[6px] rounded-full bg-white"
          />
          LIVE
        </span>
        <span className="tnum rounded-full bg-black/45 px-[10px] py-[5px] text-[10.5px] font-semibold text-white backdrop-blur">
          <Swap items={[[0, '212 watching'], [1.6, '236 watching'], [3.0, '248 watching']]} />
        </span>
      </div>

      <Anim
        k={pop(1.2, 11.3, 10)}
        className="absolute right-[16px] top-[16px] rounded-[14px] bg-white/90 px-[14px] py-[10px] text-ink shadow-lg"
      >
        <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">On the board</p>
        <p className="mt-[3px] font-serif text-[16px] italic">R = u² sin 2θ / g</p>
      </Anim>

      <div className="absolute bottom-[56px] right-[14px] flex w-[200px] flex-col items-end gap-[6px]">
        <Anim k={pop(2.0, 11.3, 10)} className="rounded-[12px] rounded-br-[4px] bg-white/92 px-[10px] py-[6px] text-[10.5px] leading-snug text-ink">
          <b className="font-semibold">Ishaan:</b> Ma’am, why sin 2θ?
        </Anim>
        <Anim k={pop(2.9, 11.3, 10)} className="rounded-[12px] rounded-br-[4px] bg-white/92 px-[10px] py-[6px] text-[10.5px] leading-snug text-ink">
          <b className="font-semibold">Diya:</b> Got it, thank you ma’am!
        </Anim>
      </div>

      <div className="absolute inset-x-[16px] bottom-[14px] flex items-end justify-between text-white">
        <div>
          <p className="text-[15px] font-semibold tracking-[-0.02em]">Projectile motion</p>
          <p className="text-[10.5px] text-white/70">Ms. Ananya Iyer · Kinematics, Lecture 7</p>
        </div>
        <div className="flex gap-[6px]">
          {[Mic, Video, MessageCircle].map((Icon, i) => (
            <span key={i} className="grid size-[30px] place-items-center rounded-full bg-white/15 backdrop-blur">
              <Icon size={13} strokeWidth={2.2} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Batches() {
  return (
    <div className="absolute left-[552px] top-[84px] h-[286px] w-[249px] rounded-[20px] bg-mist p-[14px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">Today’s batches</p>
        <Label>Mon</Label>
      </div>
      <div className="mt-[10px] space-y-[8px]">
        {BATCHES.map(([name, time, color, live], i) => (
          <div key={name} className="flex h-[52px] items-center gap-[10px] rounded-[14px] bg-white px-[10px]">
            <span className="grid size-[32px] place-items-center rounded-[10px]" style={{ background: `${color}1c`, color }}>
              <BookOpen size={15} strokeWidth={2.2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11.5px] font-semibold">{name}</span>
              <span className="block text-[10px] text-muted">{time}</span>
            </span>
            {live ? (
              <Chip color="#e11d48">Live</Chip>
            ) : (
              <span className="flex -space-x-[6px]">
                {[0, 1].map((n) => (
                  <Avatar key={n} initials="" size={18} index={i * 2 + n} className="ring-2 ring-white" />
                ))}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AiTest() {
  return (
    <div className="absolute left-[26px] top-[384px] flex h-[208px] w-[510px] gap-[14px] rounded-[20px] border border-line p-[16px]">
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-semibold">AI test · Kinematics</p>
            <p className="text-[10.5px] text-muted">10 questions · mixed difficulty</p>
          </div>
        </div>
        <div className="relative mt-[10px]">
          <Anim
            k={[[0, 'opacity:1'], [5.0, 'opacity:1'], [5.3, 'opacity:0'], [11.6, 'opacity:0'], [11.9, 'opacity:1']]}
            className="absolute inset-x-0 top-0 space-y-[5px]"
          >
            {[92, 78, 86, 64].map((w, i) => (
              <div key={i} className="relative h-[26px] overflow-hidden rounded-[10px] bg-mist" style={{ width: `${w}%` }}>
                <Anim
                  k={[
                    [0, 'transform:translateX(-100%)'],
                    [4.35 + i * 0.05, 'transform:translateX(-100%)'],
                    [5.2 + i * 0.05, 'transform:translateX(100%)'],
                  ]}
                  ease="linear"
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(90deg,transparent,${ACCENT}40,transparent)` }}
                />
              </div>
            ))}
          </Anim>
          <div className="space-y-[5px]">
            {QUESTIONS.map(([question, level], i) => (
              <Anim
                key={question}
                k={pop(5.1 + i * 0.3, 11.3, 8)}
                className="flex items-center gap-[8px] rounded-[10px] bg-mist px-[9px] py-[6px] text-[10.5px]"
              >
                <span className="font-mono text-[9.5px] text-muted">Q{i + 1}</span>
                <span className="min-w-0 flex-1 truncate">{question}</span>
                <span className="text-[9px] font-semibold" style={{ color: LEVEL[level] }}>
                  {level}
                </span>
              </Anim>
            ))}
          </div>
        </div>
      </div>

      <div className="w-[170px] shrink-0 rounded-[16px] bg-mist p-[12px]">
        <span
          className="flex h-[30px] items-center justify-center gap-[6px] rounded-full text-[11px] font-semibold text-white"
          style={{ background: ACCENT }}
        >
          <Sparkles size={13} strokeWidth={2.2} />
          Generate with AI
        </span>
        <div className="mt-[10px]">
          <Label>Auto-graded</Label>
          <p className="tnum mt-[4px] text-[18px] font-semibold tracking-[-0.03em]">
            <Swap items={[[0, '—'], [6.6, '0/248'], [7.0, '248/248']]} />
          </p>
          <div className="mt-[6px] flex h-[48px] items-end gap-[6px]">
            {SCORES.map((score, i) => (
              <Anim
                key={i}
                k={grow(6.7 + i * 0.08, 0.7)}
                className="flex-1 origin-bottom rounded-t-[5px]"
                style={{ height: `${score}%`, background: i === 3 ? ACCENT : `${ACCENT}55` }}
              />
            ))}
          </div>
          <p className="mt-[5px] text-[9.5px] text-muted">
            Class average <b className="font-semibold text-ink">72%</b>
          </p>
        </div>
      </div>
    </div>
  );
}

function Report() {
  return (
    <div className="absolute left-[552px] top-[384px] h-[208px] w-[249px] rounded-[20px] border border-line p-[14px]">
      <div className="flex items-center gap-[9px]">
        <Avatar initials="AS" size={30} index={1} />
        <div>
          <p className="text-[12px] font-semibold">Aarav Sharma</p>
          <p className="text-[10px] text-muted">JEE 2027 · Roll 14</p>
        </div>
      </div>
      <div className="mt-[10px] flex items-center gap-[12px]">
        <Ring value={0.84} size={74} stroke={8} color={ACCENT} at={8.0}>
          <span className="tnum block text-[16px] font-semibold leading-none">84%</span>
          <span className="block text-[8.5px] text-muted">Overall</span>
        </Ring>
        <div className="flex-1 space-y-[7px]">
          {[
            ['Physics', 88],
            ['Chemistry', 79],
            ['Maths', 86],
          ].map(([subject, score], i) => (
            <div key={subject}>
              <div className="flex justify-between text-[9.5px]">
                <span className="text-muted">{subject}</span>
                <span className="tnum font-semibold">{score}</span>
              </div>
              <div className="mt-[3px] h-[5px] rounded-full bg-mist">
                <Anim
                  k={grow(8.2 + i * 0.12, 0.9, 11.3, 'X')}
                  className="h-full origin-left rounded-full"
                  style={{ width: `${score}%`, background: ACCENT }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <Swap
        className="mt-[12px] w-full"
        items={[
          [
            0,
            <span key="send" className="flex h-[36px] w-[221px] items-center justify-center gap-[7px] rounded-[12px] bg-ink text-[11.5px] font-semibold text-white">
              <FileCheck2 size={14} strokeWidth={2.2} />
              Send reports to parents
            </span>,
          ],
          [
            9.0,
            <span key="sent" className="flex h-[36px] w-[221px] items-center justify-center rounded-[12px] bg-[#16a34a] text-[11.5px] font-semibold text-white">
              ✓ Sent on WhatsApp
            </span>,
          ],
        ]}
      />
    </div>
  );
}

export default function Academy() {
  return (
    <Frame bg="linear-gradient(160deg,#e3efff 0%,#f1f6ff 55%,#e2ecff 100%)" product={product}>
      <Window nav={[Video, BookOpen, FileCheck2, Users, CalendarDays, BarChart3, Settings]} active={0} accent={ACCENT}>
        <Top title="Live classroom" sub="Vidya Coaching · JEE 2027 batch">
          <SearchBox placeholder="Search students…" width={180} />
          <BellButton />
          <UserChip name="Priya · Admin" initials="P" index={2} />
        </Top>
        <LiveClass />
        <Batches />
        <AiTest />
        <Report />
      </Window>

      <Toast
        at={9.4}
        icon={MessageCircle}
        color="#16a34a"
        title="Reports sent to 248 parents"
        sub="With marks, attendance & remarks"
        className="left-[600px] top-[350px]"
      />

      <Cursor
        path={[
          [0.4, 520, 700],
          [3.6, 520, 700],
          [4.1, 545, 469],
          [4.6, 545, 469],
          [7.6, 640, 560],
          [8.5, 786, 584],
          [9.3, 786, 584],
          [10.6, 700, 520],
        ]}
        clicks={[
          [4.25, 545, 469],
          [8.7, 786, 584],
        ]}
      />
    </Frame>
  );
}
