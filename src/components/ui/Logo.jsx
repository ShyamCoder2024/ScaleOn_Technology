import { cn } from '../../lib/utils';

// Official ScaleOn Technologies lockup (vector, aspect 1329:239).
export function Logo({ tone = 'dark', className, ...props }) {
  return (
    <img
      src={tone === 'light' ? '/brand/scaleon-logo-white.svg' : '/brand/scaleon-logo.svg'}
      alt="Scaleon Technologies"
      width="1329"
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
