import { LOCKUP_SRC } from '../../lib/brandPaths';
import { cn } from '../../lib/utils';

// Official ScaleOn Technology lockup (vector, aspect 1202:239).
export function Logo({ tone = 'dark', className, ...props }) {
  return (
    <img
      src={tone === 'light' ? LOCKUP_SRC.light : LOCKUP_SRC.dark}
      alt="Scaleon Technology"
      width="1202"
      height="239"
      decoding="async"
      className={cn('h-8 w-auto', className)}
      {...props}
    />
  );
}

export function Mark({ tone = 'dark', className, alt = '', ...props }) {
  return (
    <img
      src={tone === 'light' ? '/brand/scaleon-mark-white.svg' : '/brand/scaleon-mark.svg'}
      alt={alt}
      width="239"
      height="239"
      decoding="async"
      className={cn('size-8', className)}
      {...props}
    />
  );
}
