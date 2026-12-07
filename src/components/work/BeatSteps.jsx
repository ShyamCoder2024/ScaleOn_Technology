import { useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';

const LOOP = 12;

// The three story beats of a walkthrough. While the video plays, the active
// step and its progress bar follow `video.currentTime` (written straight to
// the DOM each frame, no re-renders); clicking a step jumps the video there.
export function BeatSteps({ beats, accent, video, tone = 'dark', className }) {
  const itemsRef = useRef([]);

  useEffect(() => {
    if (!video) return undefined;
    let frame = 0;

    const paint = () => {
      const t = video.currentTime % LOOP;
      beats.forEach((beat, i) => {
        const el = itemsRef.current[i];
        if (!el) return;
        const end = beats[i + 1]?.at ?? LOOP;
        const progress = Math.min(1, Math.max(0, (t - beat.at) / (end - beat.at)));
        el.dataset.active = t >= beat.at && t < end ? 'true' : 'false';
        el.style.setProperty('--progress', progress.toFixed(3));
      });
    };
    const loop = () => {
      paint();
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      paint();
    };

    video.addEventListener('play', start);
    video.addEventListener('pause', stop);
    video.addEventListener('seeked', paint);
    if (!video.paused) start();
    else paint();

    return () => {
      cancelAnimationFrame(frame);
      video.removeEventListener('play', start);
      video.removeEventListener('pause', stop);
      video.removeEventListener('seeked', paint);
    };
  }, [video, beats]);

  const dark = tone === 'dark';

  return (
    <ol className={cn('grid gap-1.5', className)} style={{ '--accent': accent }}>
      {beats.map((beat, i) => (
        <li key={beat.at}>
          <button
            ref={(el) => {
              itemsRef.current[i] = el;
            }}
            type="button"
            data-active={i === 0 ? 'true' : 'false'}
            disabled={!video}
            onClick={() => {
              if (!video) return;
              video.currentTime = beat.at + 0.05;
              video.play().catch(() => {});
            }}
            className={cn(
              'group/step relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-3.5 py-3 text-left transition-colors duration-300 disabled:cursor-default',
              dark
                ? 'text-white/55 enabled:hover:bg-white/[0.05] data-[active=true]:bg-white/[0.07] data-[active=true]:text-white'
                : 'text-ink/55 enabled:hover:bg-ink/[0.04] data-[active=true]:bg-ink/[0.05] data-[active=true]:text-ink',
            )}
          >
            <span className={cn('font-mono text-[11px] tracking-[0.1em]', dark ? 'text-white/35' : 'text-ink/35')}>0{i + 1}</span>
            <span className="text-[14px] font-medium leading-snug sm:text-[15px]">{beat.label}</span>
            <span
              aria-hidden="true"
              className="absolute inset-x-3.5 bottom-0 h-[2px] origin-left scale-x-[var(--progress,0)] rounded-full opacity-0 transition-opacity duration-300 group-data-[active=true]/step:opacity-100"
              style={{ background: 'var(--accent)' }}
            />
          </button>
        </li>
      ))}
    </ol>
  );
}
