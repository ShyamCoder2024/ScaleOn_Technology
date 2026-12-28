import { useCallback, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const variants = {
  volt: {
    root: 'bg-volt text-ink shadow-[0_10px_30px_-12px_rgba(140,190,20,0.7)] hover:bg-volt-strong',
    dot: 'bg-ink text-volt',
  },
  ink: {
    root: 'bg-ink text-white shadow-[0_12px_30px_-14px_rgba(10,10,11,0.6)] hover:bg-ink-3',
    dot: 'bg-volt text-ink',
  },
  glass: {
    root: 'glass-dark text-white hover:bg-white/15',
    dot: 'bg-white text-ink',
  },
  light: {
    root: 'bg-white text-ink border border-line hover:border-ink/20',
    dot: 'bg-ink text-white',
  },
};

// Pill CTA in the mono/uppercase style of the design. On fine pointers it
// drifts slightly toward the cursor (DOM-only, no re-renders).
export function PillLink({ href, children, variant = 'volt', icon = true, magnetic = true, className, ...props }) {
  const ref = useRef(null);
  const dotRef = useRef(null);
  const v = variants[variant];

  const onPointerMove = useCallback(
    (event) => {
      if (!magnetic || event.pointerType !== 'mouse' || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      ref.current.style.transform = `translate3d(${dx * 0.12}px, ${dy * 0.22}px, 0)`;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${dx * 0.06}px, ${dy * 0.1}px, 0)`;
    },
    [magnetic],
  );

  const onPointerLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = '';
    if (dotRef.current) dotRef.current.style.transform = '';
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn(
        'group/btn relative inline-flex h-12 select-none items-center gap-3 rounded-full font-mono text-[12px] font-medium uppercase tracking-[0.14em]',
        'transition-[transform,scale,background-color,border-color,box-shadow] duration-500 ease-out-expo active:scale-[0.96] active:duration-150',
        icon ? 'pl-6 pr-1.5' : 'px-6',
        v.root,
        className,
      )}
      {...props}
    >
      <span className="relative">{children}</span>
      {icon && (
        <span
          ref={dotRef}
          aria-hidden="true"
          className={cn('grid size-9 place-items-center rounded-full transition-transform duration-500 ease-out-expo', v.dot)}
        >
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover/btn:rotate-45" strokeWidth={2.2} />
        </span>
      )}
    </a>
  );
}
