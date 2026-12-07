import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';
import { Mark } from '../ui/Logo';

// Three.js is downloaded only when this block nears the viewport. Until the
// first WebGL frame (or forever, without WebGL / with reduced motion) a
// static mark is shown in the same spot.
export function Mark3D({ className }) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let scene = null;
    let loading = false;
    let disposed = false;
    let inView = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !scene && !loading) {
          loading = true;
          import('./markScene.js')
            .then(({ createMarkScene }) => {
              if (disposed) return;
              scene = createMarkScene(canvasRef.current, host, { onReady: () => setReady(true) });
              scene?.setVisible(inView);
            })
            .catch(() => {});
        }
        scene?.setVisible(inView);
      },
      { rootMargin: '240px 0px' },
    );
    observer.observe(host);

    return () => {
      disposed = true;
      observer.disconnect();
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={hostRef} aria-hidden="true" className={cn('relative', className)}>
      <div
        className={cn(
          'absolute inset-0 grid place-items-center transition-opacity duration-1000',
          ready && 'opacity-0',
        )}
      >
        <div className="animate-float">
          <Mark tone="light" className="size-[min(52vw,220px)] drop-shadow-[0_30px_40px_rgba(9,44,110,0.45)] sm:size-[240px]" />
        </div>
      </div>
      <canvas
        ref={canvasRef}
        className={cn('absolute inset-0 size-full opacity-0 transition-opacity duration-1000', ready && 'opacity-100')}
      />
    </div>
  );
}
