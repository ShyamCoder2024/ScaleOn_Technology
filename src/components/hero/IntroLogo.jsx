import { RING, WORD_LINE_1, WORD_LINE_2, ZIGZAG_PATH } from '../../lib/brandPaths';

// Brand lockup split into parts for the first-visit intro. Rendered on every
// page but only displayed while <html> has the `intro` class (see index.css).
export function IntroLogo() {
  return (
    <div className="intro-logo" aria-hidden="true">
      <div className="intro-mark absolute inset-y-0 left-0 w-[17.984%]">
        <svg viewBox="0 0 239 239" className="absolute inset-0 size-full overflow-visible">
          <circle
            className="intro-ring"
            cx={RING.cx}
            cy={RING.cy}
            r={RING.r}
            fill="none"
            stroke="currentColor"
            strokeWidth={RING.stroke}
            pathLength="1"
            transform={`rotate(-90 ${RING.cx} ${RING.cy})`}
          />
        </svg>
        <div className="intro-zig absolute inset-0">
          <svg viewBox="0 0 239 239" className="size-full">
            <path d={ZIGZAG_PATH} fill="currentColor" fillRule="evenodd" />
          </svg>
        </div>
      </div>

      <div className="intro-word absolute inset-0">
        <span className="intro-line absolute left-[21.169%] top-[11.31%] h-[33.46%] w-[47.605%] overflow-hidden">
          <svg viewBox="281.33 27.03 632.67 79.97" className="block size-full">
            <path d={WORD_LINE_1} fill="currentColor" fillRule="evenodd" />
          </svg>
        </span>
        <span className="intro-line absolute left-[21.071%] top-[56.904%] h-[33.473%] w-[79.005%] overflow-hidden">
          <svg viewBox="280.03 136 1049.97 80" className="block size-full">
            <path d={WORD_LINE_2} fill="currentColor" fillRule="evenodd" />
          </svg>
        </span>
      </div>

      <div className="intro-progress absolute left-1/2 top-[calc(100%+34px)] h-[2px] w-28 -translate-x-1/2 overflow-hidden rounded-full bg-ink/10">
        <span className="block h-full w-full origin-left rounded-full bg-ink" />
      </div>
    </div>
  );
}
