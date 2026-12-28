import { cn } from '../../lib/utils';

// The background of an inset section panel, on its own layer so it can open
// and close with the scroll while the text above it stays still (motion.css).
// The parent needs `relative isolate` and the corner radius.
export function SheetPlate({ close = false, className, children }) {
  return (
    <div
      aria-hidden="true"
      data-close={close ? '' : undefined}
      className={cn('sheet-plate pointer-events-none absolute inset-0 -z-10 rounded-[inherit]', className)}
    >
      {children}
    </div>
  );
}
