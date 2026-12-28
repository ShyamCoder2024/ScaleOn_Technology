import { useEffect, useRef } from 'react';
import { overview } from '../lib/content';
import { SheetPlate } from './ui/SheetPlate';
import {
  AiSparkles,
  DriveMark,
  FigmaMark,
  GitHubMark,
  MicGlyph,
  NotionMark,
  Pointer,
  SearchGlyph,
  SlackMark,
  TeamsMark,
  Tick,
  ToastSparkle,
} from './overview/icons';

// Styles live in ./overview/overview.css (loaded from index.css).

const TOOLS = {
  teams: { label: 'Microsoft Teams', Mark: TeamsMark },
  notion: { label: 'Notion', Mark: NotionMark },
  github: { label: 'GitHub', Mark: GitHubMark },
  drive: { label: 'Google Drive', Mark: DriveMark },
  figma: { label: 'Figma', Mark: FigmaMark },
  slack: { label: 'Slack', Mark: SlackMark },
};
const CHIP_ROWS = [['teams'], ['notion', 'github'], ['drive', 'figma']];

// The sample week in the chart: day, spoken name, hours saved, bar height (in
// design units).
const WEEK = [
  ['MON', 'Monday', 2, 43.2],
  ['TUE', 'Tuesday', 6, 80.9],
  ['WED', 'Wednesday', 12, 131.7],
  ['THU', 'Thursday', 20, 165.5],
  ['FRI', 'Friday', 31, 203.2],
  ['SAT', 'Saturday', 40, 235.2],
  ['SUN', 'Sunday', 48, 265],
];
const WEEK_LABEL = `Hours saved per day: ${WEEK.map(([, name, hours]) => `${name} ${hours}`).join(', ')}`;

// Every animation of the entrance has finished by then (see overview.css).
const ENTRANCE_MS = 1850;

// One-shot entrance. Cards start hidden (CSS, only when JavaScript and motion
// are on), get `data-entrance="run"` when they scroll into view and
// `data-entrance="done"` once the choreography is over, which hands them back
// to their plain static styles. On desktop and tablet the five cards play as
// one composition; on phones, where they stack, each card plays as it arrives.
function useEntrance(stageRef) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const cards = [...stage.querySelectorAll('.fm-card')];
    const settle = (items) => items.forEach((card) => card.setAttribute('data-entrance', 'done'));

    if (typeof IntersectionObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      settle(cards);
      return undefined;
    }

    const timers = new Set();
    const play = (items) => {
      const fresh = items.filter((card) => !card.hasAttribute('data-entrance'));
      if (fresh.length === 0) return;
      fresh.forEach((card) => card.setAttribute('data-entrance', 'run'));
      const timer = setTimeout(() => {
        timers.delete(timer);
        settle(fresh);
      }, ENTRANCE_MS);
      timers.add(timer);
    };

    const stacked = matchMedia('(max-width: 700px)');
    let observer = null;
    const watch = () => {
      observer?.disconnect();
      if (stacked.matches) {
        observer = new IntersectionObserver(
          (entries) => {
            const arrived = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
            arrived.forEach((card) => observer.unobserve(card));
            play(arrived);
          },
          { threshold: 0.22 },
        );
        cards.filter((card) => !card.hasAttribute('data-entrance')).forEach((card) => observer.observe(card));
      } else {
        // Starts once a good third of the composition is on screen — or, on a
        // very short window, once it fills most of what there is to see.
        observer = new IntersectionObserver(
          (entries) => {
            const ready = entries.some((entry) => {
              if (!entry.isIntersecting) return false;
              const viewport = entry.rootBounds?.height ?? window.innerHeight;
              return entry.intersectionRatio >= 0.35 || entry.intersectionRect.height >= viewport * 0.6;
            });
            if (!ready) return;
            observer.disconnect();
            play(cards);
          },
          { threshold: [0.1, 0.2, 0.35] },
        );
        observer.observe(stage);
      }
    };
    watch();
    stacked.addEventListener('change', watch);

    return () => {
      observer?.disconnect();
      stacked.removeEventListener('change', watch);
      timers.forEach(clearTimeout);
      settle(cards.filter((card) => card.getAttribute('data-entrance') === 'run'));
    };
  }, [stageRef]);
}

function Chip({ tool, className }) {
  const { label, Mark } = TOOLS[tool];
  return (
    <span className={className ? `fm-chip ${className}` : 'fm-chip'}>
      {label}
      <Mark />
    </span>
  );
}

function Window({ className }) {
  return (
    <div className={`fm-win ${className}`}>
      <div className="fm-win-bar">
        <i />
        <i />
        <i />
      </div>
      <div className="fm-win-body">
        <i />
      </div>
    </div>
  );
}

export function Overview() {
  const stageRef = useRef(null);
  useEntrance(stageRef);
  const { automate, notification, connect, insights, search } = overview;

  return (
    <section id="overview" aria-labelledby="overview-title" className="px-2 pb-24 sm:px-3 sm:pb-32">
      <div className="relative isolate rounded-[28px] p-2 sm:rounded-[36px] sm:p-5 lg:p-8 2xl:p-14">
        <SheetPlate className="bg-mist [--sheet-from:0.965]" />
        <div className="fm-fit">
          <div ref={stageRef} className="fm-stage">
            <article className="fm-card fm-automate">
              <div className="fm-copy">
                <h2 id="overview-title" className="fm-title">
                  <span className="fm-accent">{automate.accent}</span> {automate.title[0]}
                  <br />
                  {automate.title[1]}
                </h2>
                <p className="fm-sub">{automate.description}</p>
              </div>
              <div className="fm-illo" aria-hidden="true">
                <Window className="fm-win-back" />
                <Window className="fm-win-front" />
                <div className="fm-pill-ai">
                  <span className="fm-lines">
                    <i />
                    <i />
                  </span>
                  <AiSparkles />
                </div>
                <div className="fm-pill-wf">
                  <span className="fm-tick">
                    <Tick />
                  </span>
                  {automate.badge}
                </div>
                <Pointer className="fm-cursor" />
              </div>
            </article>

            <article className="fm-card fm-notif" aria-label="Automation notification">
              <div className="fm-toast-wrap">
                <span className="fm-toast-ledge" aria-hidden="true" />
                <div className="fm-toast">
                  <ToastSparkle />
                  <p className="fm-toast-text">
                    <strong>{notification.title}</strong>
                    <span>{notification.text}</span>
                  </p>
                  <span className="fm-toast-time">{notification.time}</span>
                </div>
              </div>
            </article>

            <article className="fm-card fm-connect" aria-labelledby="overview-connect">
              <h3 id="overview-connect" className="fm-title">
                {connect.title[0]}
                <br />
                {connect.title[1]}
              </h3>
              <p className="fm-sub">{connect.description}</p>
              <ul className="fm-chips">
                {CHIP_ROWS.map((row, index) => (
                  <li key={row.join('-')} className={`fm-chip-row fm-r${index + 1}`}>
                    {row.map((tool) => (
                      <Chip key={tool} tool={tool} />
                    ))}
                  </li>
                ))}
              </ul>
              <Chip tool="slack" className="fm-chip-slack" />
            </article>

            <article className="fm-card fm-insights" aria-labelledby="overview-insights">
              <p id="overview-insights" className="fm-tag">
                {insights.tag}
              </p>
              <h3 className="fm-title">{insights.value}</h3>
              <p className="fm-sub">{insights.label}</p>
              <div className="fm-chart" role="img" aria-label={WEEK_LABEL}>
                {WEEK.map(([day, , hours, height]) => (
                  <div key={day} className="fm-col" aria-hidden="true">
                    <span className="fm-bar" style={{ '--h': height }}>
                      {hours}h
                    </span>
                    <span className="fm-day">{day}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="fm-card fm-search" aria-labelledby="overview-search">
              <h3 id="overview-search" className="fm-title">
                {search.title[0]}
                <br />
                {search.title[1]}
              </h3>
              <div className="fm-bar-search" aria-hidden="true">
                <span className="fm-mag">
                  <SearchGlyph />
                </span>
                <span className="fm-placeholder">{search.placeholder}</span>
                <MicGlyph className="fm-mic" />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
