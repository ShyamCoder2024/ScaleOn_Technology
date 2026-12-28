import { useCallback, useRef } from 'react';
import { cn } from '../../lib/utils';

// Subtle 3D tilt, cursor spotlight and edge light for mouse users. The edge
// colour can be set per card with the --edge variable (see src/motion.css). Values are written to CSS
// variables once per frame, so hovering never re-renders React.
export function TiltCard({ as: Tag = 'div', max = 5, className, children, ...props }) {
  const ref = useRef(null);
  const frame = useRef(0);
  const point = useRef({ x: 0, y: 0 });

  const onPointerMove = useCallback(
    (event) => {
      if (event.pointerType !== 'mouse') return;
      point.current = { x: event.clientX, y: event.clientY };
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const px = (point.current.x - rect.left) / rect.width;
        const py = (point.current.y - rect.top) / rect.height;
        node.style.setProperty('--rx', `${(0.5 - py) * max}deg`);
        node.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
        node.style.setProperty('--mx', `${px * 100}%`);
        node.style.setProperty('--my', `${py * 100}%`);
        node.dataset.active = 'true';
      });
    },
    [max],
  );

  const onPointerLeave = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    const node = ref.current;
    if (!node) return;
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
    node.dataset.active = 'false';
  }, []);

  return (
    <Tag
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn(
        'group/tilt relative [transform:perspective(1100px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]',
        'transition-transform duration-700 ease-out-expo data-[active=true]:duration-200',
        className,
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-data-[active=true]/tilt:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.14), transparent 45%)',
        }}
      />
      <span aria-hidden="true" className="edge-light" />
    </Tag>
  );
}
