import { useId } from 'react';
import { Bell, LogOut, Search as SearchIcon } from 'lucide-react';

// Every animation in the studio runs on one 12-second loop. Keyframes are
// written in seconds, which lets the renderer seek any frame exactly.
export const T = 12;
export const OUT = 11.3;
const EXPO = 'cubic-bezier(.16,1,.3,1)';
export const INOUT = 'cubic-bezier(.65,0,.35,1)';

const pct = (t) => `${((t / T) * 100).toFixed(3)}%`;
const cleanId = (id) => id.replace(/[^a-zA-Z0-9]/g, '');

function entries(k) {
  const map = new Map();
  for (const [t, v] of k) map.set(Math.max(0, Math.min(T, Number(t.toFixed(3)))), v);
  const list = [...map.entries()].sort((a, b) => a[0] - b[0]);
  if (list[0][0] > 0) list.unshift([0, list[0][1]]);
  if (list.at(-1)[0] < T) list.push([T, list.at(-1)[1]]);
  return list;
}

export function Anim({ as: Tag = 'div', k, ease = EXPO, className, style, children, ...rest }) {
  const name = `k${cleanId(useId())}`;
  const css = `@keyframes ${name}{${entries(k)
    .map(([t, v]) => `${pct(t)}{${v};animation-timing-function:${ease}}`)
    .join('')}}`;
  return (
    <>
      <style>{css}</style>
      <Tag className={className} style={{ ...style, animation: `${name} ${T}s linear infinite both` }} {...rest}>
        {children}
      </Tag>
    </>
  );
}

const SHOW = 'opacity:1;transform:none';
const hidden = (dy, s = 0.97) => `opacity:0;transform:translateY(${dy}px) scale(${s})`;

export const fade = (tIn, tOut = OUT) => [
  [0, 'opacity:0'],
  [tIn, 'opacity:0'],
  [tIn + 0.45, 'opacity:1'],
  [tOut, 'opacity:1'],
  [tOut + 0.4, 'opacity:0'],
];

export const pop = (tIn, tOut = OUT, dy = 14) => [
  [0, hidden(dy)],
  [tIn, hidden(dy)],
  [tIn + 0.55, SHOW],
  [tOut, SHOW],
  [tOut + 0.35, hidden(-6, 0.98)],
  [T, hidden(dy)],
];

export const slide = (tIn, tOut = OUT, dx = 40) => [
  [0, `opacity:0;transform:translateX(${dx}px)`],
  [tIn, `opacity:0;transform:translateX(${dx}px)`],
  [tIn + 0.6, SHOW],
  [tOut, SHOW],
  [tOut + 0.35, `opacity:0;transform:translateX(${dx / 2}px)`],
  [T, `opacity:0;transform:translateX(${dx}px)`],
];

export const draw = (tIn, dur = 1.2, tOut = OUT) => [
  [0, 'stroke-dashoffset:1;opacity:1'],
  [tIn, 'stroke-dashoffset:1;opacity:1'],
  [tIn + dur, 'stroke-dashoffset:0;opacity:1'],
  [tOut, 'stroke-dashoffset:0;opacity:1'],
  [tOut + 0.4, 'stroke-dashoffset:0;opacity:0'],
  [T - 0.05, 'stroke-dashoffset:1;opacity:0'],
  [T, 'stroke-dashoffset:1;opacity:1'],
];

export const grow = (tIn, dur = 0.9, tOut = OUT, axis = 'Y') => [
  [0, `transform:scale${axis}(0)`],
  [tIn, `transform:scale${axis}(0)`],
  [tIn + dur, `transform:scale${axis}(1)`],
  [tOut, `transform:scale${axis}(1)`],
  [tOut + 0.4, `transform:scale${axis}(0)`],
];

// Discrete state changes, e.g. a status chip going New → Packed → Shipped.
export const steps = (list, dur = 0.45, tOut = OUT) => {
  const out = [[0, list[0][1]]];
  for (let i = 1; i < list.length; i++) out.push([list[i][0], list[i - 1][1]], [list[i][0] + dur, list[i][1]]);
  out.push([tOut, list.at(-1)[1]], [tOut + dur, list[0][1]]);
  return out;
};

// Stacked values that roll from one to the next at the given times.
export function Swap({ items, className = '' }) {
  if (items.length === 1) return <span className={`inline-grid ${className}`}>{items[0][1]}</span>;
  return (
    <span className={`inline-grid ${className}`}>
      {items.map(([t, node], i) => {
        const next = items[i + 1]?.[0] ?? OUT;
        const up = 'opacity:0;transform:translateY(-45%)';
        const down = 'opacity:0;transform:translateY(45%)';
        const k =
          i === 0
            ? [[0, SHOW], [next, SHOW], [next + 0.4, up], [OUT, down], [OUT + 0.4, SHOW]]
            : [[0, down], [t, down], [t + 0.4, SHOW], [next, SHOW], [next + 0.4, up], [T, down]];
        return (
          <Anim as="span" key={i} k={k} className="col-start-1 row-start-1 inline-block whitespace-nowrap">
            {node}
          </Anim>
        );
      })}
    </span>
  );
}

export function Cursor({ path, clicks = [] }) {
  const moves = path.map(([t, x, y]) => [t, `transform:translate(${x}px,${y}px)`]);
  return (
    <>
      <Anim k={moves} ease={INOUT} className="pointer-events-none absolute left-0 top-0 z-[70]">
        <Anim k={fade(path[0][0], path.at(-1)[0])} className="drop-shadow-[0_6px_10px_rgba(0,0,0,.28)]">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 2.5l15.5 8.4-6.8 1.7-3.2 6.6z" fill="#0a0a0b" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round" />
          </svg>
        </Anim>
      </Anim>
      {clicks.map(([t, x, y]) => (
        <Anim
          key={`${t}-${x}`}
          k={[
            [0, 'opacity:0;transform:scale(.2)'],
            [t, 'opacity:0;transform:scale(.2)'],
            [t + 0.05, 'opacity:.6;transform:scale(.35)'],
            [t + 0.65, 'opacity:0;transform:scale(1.5)'],
          ]}
          className="pointer-events-none absolute z-[69] size-[36px] rounded-full border-2 border-white bg-black/20"
          style={{ left: x + 4 - 18, top: y + 3 - 18 }}
        />
      ))}
    </>
  );
}

function Beats({ beats, accent }) {
  return (
    <div className="absolute bottom-[16px] left-1/2 z-50 flex -translate-x-1/2 items-center gap-[12px] rounded-full bg-[#0a0a0b] py-[8px] pl-[12px] pr-[18px] text-white shadow-[0_16px_34px_-14px_rgba(0,0,0,.55)]">
      <div className="flex gap-[4px]">
        {beats.map((beat, i) => {
          const end = Math.min(beats[i + 1]?.at ?? T, 11.6);
          return (
            <span key={beat.at} className="relative h-[4px] w-[20px] overflow-hidden rounded-full bg-white/20">
              <Anim
                k={[
                  [0, 'transform:scaleX(0)'],
                  [beat.at, 'transform:scaleX(0)'],
                  [end, 'transform:scaleX(1)'],
                  [11.6, 'transform:scaleX(1)'],
                  [11.9, 'transform:scaleX(0)'],
                ]}
                ease="linear"
                className="absolute inset-0 origin-left rounded-full"
                style={{ background: accent }}
              />
            </span>
          );
        })}
      </div>
      <Swap
        items={beats.map((beat, i) => [
          beat.at,
          <span key={beat.at} className="text-[13px] font-medium tracking-[-0.01em]">
            <span className="mr-[8px] font-mono text-[10.5px] text-white/45">0{i + 1}</span>
            {beat.label}
          </span>,
        ])}
      />
    </div>
  );
}

export function Frame({ bg, product, children }) {
  return (
    <div className="stage relative overflow-hidden text-ink" style={{ background: bg }}>
      <svg className="absolute inset-0" width="1000" height="750" aria-hidden="true">
        <path d="M-40 560 L1040 120" stroke="rgba(255,255,255,.6)" strokeWidth="1.2" />
        <path d="M120 -40 L760 800" stroke="rgba(255,255,255,.45)" strokeWidth="1.2" />
      </svg>
      {children}
      {product && <Beats beats={product.beats} accent={product.accent} />}
      <img src="/brand/scaleon-logo.svg" alt="" className="absolute bottom-[23px] right-[28px] h-[10px] opacity-30" />
    </div>
  );
}

export function Window({ nav = [], active = 0, accent, markTone = 'light', dark = false, children }) {
  return (
    <div className="absolute left-[50px] top-[36px] flex h-[630px] w-[900px] rounded-[34px] bg-[#101114] p-[9px] pl-0 shadow-[0_50px_90px_-40px_rgba(16,32,64,.55)]">
      <div className="flex w-[64px] shrink-0 flex-col items-center pb-[16px] pt-[9px]">
        <div className="grid size-[42px] place-items-center rounded-[13px]" style={{ background: accent }}>
          <img
            src={markTone === 'light' ? '/brand/scaleon-mark-white.svg' : '/brand/scaleon-mark.svg'}
            alt=""
            className="size-[25px]"
          />
        </div>
        <div className="mt-[30px] flex flex-col items-center gap-[14px]">
          {nav.map((Icon, i) => (
            <span
              key={i}
              className={`grid size-[36px] place-items-center rounded-[11px] ${i === active ? 'bg-white/12 text-white' : 'text-white/35'}`}
            >
              <Icon size={17} strokeWidth={1.9} />
            </span>
          ))}
        </div>
        <LogOut size={16} className="mt-auto text-white/35" />
      </div>
      <div
        className={`relative flex flex-1 flex-col overflow-hidden rounded-[26px] ${dark ? 'bg-[#141519] text-white' : 'bg-white'}`}
      >
        {children}
      </div>
    </div>
  );
}

export function Top({ title, sub, children, dark = false }) {
  return (
    <div className="flex items-center justify-between px-[26px] pt-[22px]">
      <div>
        <p className="text-[24px] font-semibold leading-none tracking-[-0.035em]">{title}</p>
        {sub && <p className={`mt-[7px] text-[12px] ${dark ? 'text-white/50' : 'text-muted'}`}>{sub}</p>}
      </div>
      <div className="flex items-center gap-[10px]">{children}</div>
    </div>
  );
}

export function SearchBox({ placeholder = 'Search…', width = 190, dark = false }) {
  return (
    <span
      className={`flex h-[38px] items-center gap-[8px] rounded-full px-[14px] text-[12px] ${dark ? 'bg-white/8 text-white/45' : 'bg-mist text-muted'}`}
      style={{ width }}
    >
      <SearchIcon size={14} strokeWidth={2} />
      {placeholder}
    </span>
  );
}

export function BellButton({ dark = false }) {
  return (
    <span className={`relative grid size-[38px] place-items-center rounded-full ${dark ? 'bg-white/8' : 'bg-mist'}`}>
      <Bell size={15} strokeWidth={2} />
      <span className="absolute right-[10px] top-[9px] size-[7px] rounded-full bg-[#f43f5e] ring-2 ring-white" />
    </span>
  );
}

const AVATAR_COLORS = ['#fde68a', '#bfdbfe', '#fecdd3', '#bbf7d0', '#ddd6fe', '#fed7aa', '#a5f3fc'];

export function Avatar({ initials, size = 28, index = 0, className = '' }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-semibold text-ink/80 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36, background: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
    >
      {initials}
    </span>
  );
}

export function UserChip({ name, initials, index = 1, dark = false }) {
  return (
    <span className={`flex h-[38px] items-center gap-[8px] rounded-full pl-[4px] pr-[14px] ${dark ? 'bg-white/8' : 'bg-mist'}`}>
      <Avatar initials={initials} size={30} index={index} />
      <span className="text-[12px] font-semibold">{name}</span>
    </span>
  );
}

export function Label({ children, className = '' }) {
  return (
    <p className={`font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-muted ${className}`}>{children}</p>
  );
}

export function Chip({ children, color, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-[5px] whitespace-nowrap rounded-full px-[8px] py-[3px] text-[10.5px] font-semibold ${className}`}
      style={{ color, background: `${color}1c` }}
    >
      {children}
    </span>
  );
}

export function smooth(points) {
  return points.reduce((d, p, i, a) => {
    if (i === 0) return `M${p[0]},${p[1]}`;
    const p0 = a[i - 2] ?? a[i - 1];
    const p1 = a[i - 1];
    const p3 = a[i + 1] ?? p;
    const c1 = [p1[0] + (p[0] - p0[0]) / 6, p1[1] + (p[1] - p0[1]) / 6];
    const c2 = [p[0] - (p3[0] - p1[0]) / 6, p[1] - (p3[1] - p1[1]) / 6];
    return `${d} C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p[0]},${p[1]}`;
  }, '');
}

export function toPoints(values, w, h, pad = 6) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  return values.map((v, i) => [
    Number(((i * w) / (values.length - 1)).toFixed(1)),
    Number((pad + (1 - (v - min) / (max - min || 1)) * (h - pad * 2)).toFixed(1)),
  ]);
}

export function AreaChart({ values, width, height, color, drawAt, strokeWidth = 2.4, fillOpacity = 0.2 }) {
  const gid = `g${cleanId(useId())}`;
  const line = smooth(toPoints(values, width, height));
  const area = `${line} L${width},${height} L0,${height} Z`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={fillOpacity} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {drawAt == null ? (
        <>
          <path d={area} fill={`url(#${gid})`} />
          <path d={line} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
        </>
      ) : (
        <>
          <Anim as="path" k={fade(drawAt + 0.5)} d={area} fill={`url(#${gid})`} />
          <Anim
            as="path"
            k={draw(drawAt, 1.4)}
            ease={INOUT}
            d={line}
            pathLength="1"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            style={{ strokeDasharray: 1 }}
          />
        </>
      )}
    </svg>
  );
}

export function Ring({ value, size = 110, stroke = 11, color, track = '#eef0f3', at, children }) {
  const r = (size - stroke) / 2;
  const circle = { cx: size / 2, cy: size / 2, r, fill: 'none', strokeWidth: stroke, pathLength: 1 };
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle {...circle} stroke={track} />
        {at == null ? (
          <circle {...circle} stroke={color} strokeLinecap="round" style={{ strokeDasharray: 1, strokeDashoffset: 1 - value }} />
        ) : (
          <Anim
            as="circle"
            {...circle}
            stroke={color}
            strokeLinecap="round"
            style={{ strokeDasharray: 1 }}
            ease={INOUT}
            k={[
              [0, 'stroke-dashoffset:1'],
              [at, 'stroke-dashoffset:1'],
              [at + 1.3, `stroke-dashoffset:${1 - value}`],
              [OUT, `stroke-dashoffset:${1 - value}`],
              [OUT + 0.5, 'stroke-dashoffset:1'],
            ]}
          />
        )}
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  );
}

// Decorative QR: finder squares plus a seeded module pattern.
export function QrCode({ size = 92, seed = 7, color = '#0a0a0b' }) {
  const n = 25;
  let s = seed;
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const finder = (x, y) => x < 8 && y < 8;
  const inFinder = (x, y) => finder(x, y) || finder(n - 1 - x, y) || finder(x, n - 1 - y);
  const cells = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!inFinder(x, y) && rand() > 0.52) cells.push(`M${x},${y}h1v1h-1z`);
    }
  }
  const eye = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x + 0.5} y={y + 0.5} width="6" height="6" rx="1.4" fill="none" stroke={color} strokeWidth="1" />
      <rect x={x + 2} y={y + 2} width="3" height="3" rx="0.7" fill={color} />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" aria-hidden="true">
      <path d={cells.join('')} fill={color} />
      {[eye(0, 0), eye(n - 7, 0), eye(0, n - 7)]}
    </svg>
  );
}

export function Toast({ at, out = OUT, icon: Icon, color, title, sub, className = '', dark = false }) {
  return (
    <Anim
      k={pop(at, out)}
      className={`absolute z-40 flex items-center gap-[10px] rounded-[16px] p-[10px] pr-[18px] shadow-[0_22px_44px_-16px_rgba(15,25,45,.4)] ${dark ? 'bg-[#1f2026] text-white ring-1 ring-white/10' : 'bg-white ring-1 ring-black/5'} ${className}`}
    >
      <span className="grid size-[36px] shrink-0 place-items-center rounded-[11px]" style={{ background: `${color}22`, color }}>
        <Icon size={17} strokeWidth={2.2} />
      </span>
      <span>
        <span className="block whitespace-nowrap text-[12.5px] font-semibold">{title}</span>
        {sub && <span className={`block whitespace-nowrap text-[11px] ${dark ? 'text-white/55' : 'text-muted'}`}>{sub}</span>}
      </span>
    </Anim>
  );
}

export function Callout({ at, out = OUT, children, className = '' }) {
  return (
    <Anim
      k={pop(at, out, 10)}
      className={`absolute z-40 flex items-center gap-[8px] whitespace-nowrap rounded-full bg-[#0a0a0b] px-[14px] py-[8px] text-[12px] font-medium text-white shadow-[0_16px_34px_-12px_rgba(0,0,0,.5)] ${className}`}
    >
      <span className="size-[7px] rounded-full bg-volt" />
      {children}
    </Anim>
  );
}
