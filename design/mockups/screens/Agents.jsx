import { Bot, CalendarCheck, Database, GitBranch, Inbox, MessageCircle, Moon, Play, Settings, Sparkles, Workflow, Zap } from 'lucide-react';
import { products } from '../../../src/lib/content.js';
import { Anim, BellButton, Chip, Cursor, draw, Frame, INOUT, Label, pop, steps, Swap, Toast, Top, UserChip, Window } from '../kit.jsx';

const product = products.find((item) => item.id === 'agents');
const ACCENT = product.accent;
const INK_ACCENT = '#4d7c0f';

const NODES = {
  trigger: { x: 24, y: 64, at: 0.3, icon: Zap, color: '#f59e0b', title: 'New lead', sub: 'Meta Ads · website form', lit: 4.4, result: 'Rohan K.' },
  ai: { x: 300, y: 64, at: 0.8, icon: Sparkles, color: '#8b5cf6', title: 'AI qualifies', sub: 'Intent, budget, timeline', lit: 4.9, result: 'Score 86' },
  branch: { x: 300, y: 176, at: 1.3, icon: GitBranch, color: '#0ea5e9', title: 'Score ≥ 70?', sub: 'Route hot leads', h: 50, lit: 6.0, result: 'Yes' },
  whatsapp: { x: 24, y: 290, at: 1.6, icon: MessageCircle, color: '#16a34a', title: 'WhatsApp nurture', sub: 'Brochure + follow-ups' },
  call: { x: 300, y: 290, at: 1.9, icon: CalendarCheck, color: '#e11d48', title: 'Book a call', sub: 'Google Calendar', lit: 6.5, result: 'Booked' },
  crm: { x: 300, y: 400, at: 1.8, icon: Database, color: '#2563eb', title: 'Update CRM', sub: 'Stage, notes, owner', lit: 7.0, result: 'Synced', drag: [-276, 40] },
};

const EDGES = [
  ['M224,93 C262,93 262,93 300,93', 0.7, [4.4, 4.9]],
  ['M400,122 C400,150 400,150 400,176', 1.2, [5.6, 6.0]],
  ['M300,201 C124,201 124,240 124,290', 1.6],
  ['M400,226 C400,258 400,258 400,290', 1.8, [6.1, 6.5]],
  ['M400,348 C400,374 400,374 400,400', 3.0, [6.6, 7.0]],
  ['M124,348 C124,429 200,429 300,429', 3.1],
];

const AGENTS = [
  ['Lead follow-up', [[0, '1,284 runs'], [7.0, '1,285 runs']], Bot],
  ['Support desk', [[0, '312 chats']], Inbox],
  ['Payment reminders', [[0, '96 sent']], MessageCircle],
];

const FEED = [
  ['2:14 AM', 'Followed up Priya S. on WhatsApp', MessageCircle],
  ['3:02 AM', 'Booked a call with Rohan K.', CalendarCheck],
  ['4:40 AM', 'Answered 23 support chats', Inbox],
];

function Node({ node }) {
  const { x, y, at, icon: Icon, color, title, sub, h = 58, lit, result, drag } = node;
  const appear = pop(at, 11.3, 10);
  const body = (
    <Anim
      k={lit ? steps([[0, 'box-shadow:0 0 0 1px #e6e7eb'], [lit, `box-shadow:0 0 0 2px ${ACCENT},0 10px 24px -10px ${ACCENT}`]], 0.3) : [[0, 'box-shadow:0 0 0 1px #e6e7eb']]}
      className="flex h-full items-center gap-[10px] rounded-[14px] bg-white px-[10px]"
    >
      <span className="grid size-[32px] shrink-0 place-items-center rounded-[10px]" style={{ background: `${color}1a`, color }}>
        <Icon size={15} strokeWidth={2.2} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-semibold">{title}</span>
        {h > 50 && <span className="block truncate text-[10px] text-muted">{sub}</span>}
      </span>
      {lit && (
        <Anim k={pop(lit + 0.15, 11.3, 0)}>
          <Chip color={INK_ACCENT}>{result}</Chip>
        </Anim>
      )}
    </Anim>
  );
  return (
    <Anim k={appear} className="absolute z-10" style={{ left: x, top: y, width: 200, height: h }}>
      {drag ? (
        <Anim
          k={[
            [0, `transform:translate(${drag[0]}px,${drag[1]}px) rotate(-3deg)`],
            [2.2, `transform:translate(${drag[0]}px,${drag[1]}px) rotate(-3deg)`],
            [2.9, 'transform:translate(0,0) rotate(0deg)'],
          ]}
          ease={INOUT}
          className="size-full"
        >
          {body}
        </Anim>
      ) : (
        body
      )}
    </Anim>
  );
}

function Canvas() {
  return (
    <div
      className="absolute left-[26px] top-[84px] h-[508px] w-[534px] overflow-hidden rounded-[18px] border border-line"
      style={{ backgroundColor: '#fafbf7', backgroundImage: 'radial-gradient(#d9dccf 1px, transparent 1px)', backgroundSize: '18px 18px' }}
    >
      <div className="absolute inset-x-0 top-0 flex h-[48px] items-center justify-between border-b border-line bg-white/80 px-[14px]">
        <div className="flex items-center gap-[8px]">
          <p className="text-[13px] font-semibold">Lead follow-up agent</p>
          <Swap
            items={[
              [0, <Chip key="d" color="#6f7180">Draft</Chip>],
              [7.4, <Chip key="l" color={INK_ACCENT}>● Live 24/7</Chip>],
            ]}
          />
        </div>
        <span className="flex h-[30px] items-center gap-[6px] rounded-[9px] px-[12px] text-[11px] font-bold text-ink" style={{ background: ACCENT }}>
          <Play size={11} fill="currentColor" /> Test run
        </span>
      </div>

      <svg className="absolute inset-0" width="534" height="508" aria-hidden="true">
        {EDGES.map(([d, at, run]) => (
          <g key={d}>
            <Anim as="path" k={draw(at, 0.6)} ease={INOUT} d={d} pathLength="1" fill="none" stroke="#c7cbbd" strokeWidth="2" strokeDasharray="1" />
            {run && (
              <>
                <Anim
                  as="path"
                  k={steps([[0, 'opacity:0'], [run[1], 'opacity:1']], 0.2)}
                  d={d}
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="2.5"
                />
                <Anim
                  as="path"
                  k={[
                    [0, 'stroke-dashoffset:0.12;opacity:0'],
                    [run[0], 'stroke-dashoffset:0.12;opacity:1'],
                    [run[1], 'stroke-dashoffset:-1;opacity:1'],
                    [run[1] + 0.05, 'stroke-dashoffset:-1;opacity:0'],
                  ]}
                  ease="linear"
                  d={d}
                  pathLength="1"
                  fill="none"
                  stroke={INK_ACCENT}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="0.12 1.2"
                />
              </>
            )}
          </g>
        ))}
      </svg>
      <span className="absolute left-[150px] top-[208px] rounded-full bg-white px-[7px] py-[1px] text-[9px] font-semibold text-muted ring-1 ring-line">No</span>
      <span className="absolute left-[412px] top-[250px] rounded-full bg-white px-[7px] py-[1px] text-[9px] font-semibold text-muted ring-1 ring-line">Yes</span>

      {Object.entries(NODES).map(([id, node]) => (
        <Node key={id} node={node} />
      ))}
    </div>
  );
}

function AgentsList() {
  return (
    <div className="absolute left-[574px] top-[84px] h-[206px] w-[227px] rounded-[18px] bg-mist p-[14px]">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">Agents</p>
        <Label>3 live</Label>
      </div>
      <div className="mt-[10px] space-y-[6px]">
        {AGENTS.map(([name, runs, Icon]) => (
          <div key={name} className="flex h-[44px] items-center gap-[9px] rounded-[12px] bg-white px-[9px]">
            <span className="grid size-[28px] place-items-center rounded-[9px]" style={{ background: `${ACCENT}33`, color: INK_ACCENT }}>
              <Icon size={14} strokeWidth={2.2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11.5px] font-semibold">{name}</span>
              <span className="tnum block text-[9.5px] text-muted">
                <Swap items={runs} />
              </span>
            </span>
            <span className="size-[7px] rounded-full" style={{ background: ACCENT }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Feed() {
  return (
    <div className="absolute left-[574px] top-[304px] h-[288px] w-[227px] rounded-[18px] bg-[#101114] p-[14px] text-white">
      <div className="flex items-center gap-[7px]">
        <Moon size={14} className="text-[#d9f99d]" />
        <p className="text-[13px] font-semibold">While you slept</p>
      </div>
      <div className="mt-[10px] grid grid-cols-2 gap-[6px]">
        <div className="rounded-[10px] bg-white/[0.06] px-[9px] py-[7px]">
          <p className="text-[8.5px] uppercase tracking-[0.12em] text-white/40">Tasks</p>
          <p className="tnum text-[15px] font-semibold">
            <Swap items={[[0, '0'], [8.2, '41'], [8.7, '87'], [9.2, '146']]} />
          </p>
        </div>
        <div className="rounded-[10px] bg-white/[0.06] px-[9px] py-[7px]">
          <p className="text-[8.5px] uppercase tracking-[0.12em] text-white/40">Hours saved</p>
          <p className="tnum text-[15px] font-semibold">
            <Swap items={[[0, '0'], [8.2, '3.1'], [8.7, '6.4'], [9.2, '9.8']]} />
          </p>
        </div>
      </div>
      <div className="mt-[10px] space-y-[6px]">
        {FEED.map(([time, text, Icon], i) => (
          <Anim key={time} k={pop(8.2 + i * 0.45, 11.3, 8)} className="flex items-start gap-[8px] rounded-[10px] bg-white/[0.05] px-[9px] py-[7px]">
            <Icon size={12} className="mt-[2px] shrink-0 text-[#d9f99d]" />
            <span className="min-w-0">
              <span className="block text-[10.5px] leading-tight">{text}</span>
              <span className="block font-mono text-[9px] text-white/40">{time}</span>
            </span>
          </Anim>
        ))}
      </div>
    </div>
  );
}

export default function Agents() {
  return (
    <Frame bg="linear-gradient(160deg,#ecfccb 0%,#f7fee7 55%,#e9f9c4 100%)" product={product}>
      <Window nav={[Workflow, Bot, Inbox, Database, Settings]} active={0} accent={ACCENT} markTone="dark">
        <Top title="Automation studio" sub="Skyline Realty · 3 agents running">
          <span className="flex h-[38px] items-center gap-[7px] rounded-full bg-mist px-[14px] text-[11.5px] font-semibold">
            <span className="size-[7px] rounded-full" style={{ background: ACCENT }} />
            All systems normal
          </span>
          <BellButton />
          <UserChip name="Ops team" initials="OT" index={3} />
        </Top>
        <Canvas />
        <AgentsList />
        <Feed />
      </Window>

      <Toast at={7.3} out={9.4} icon={Bot} color={INK_ACCENT} title="Agent is live — running 24/7" sub="Handles every new lead in under a minute" className="left-[300px] top-[22px]" />

      <Cursor
        path={[
          [0.3, 520, 700],
          [1.6, 300, 640],
          [2.0, 260, 595],
          [2.2, 260, 595],
          [2.9, 536, 555],
          [3.3, 536, 555],
          [3.9, 609, 150],
          [4.4, 609, 150],
          [5.4, 520, 300],
          [6.8, 520, 300],
        ]}
        clicks={[
          [2.1, 260, 595],
          [4.1, 609, 150],
        ]}
      />
    </Frame>
  );
}
