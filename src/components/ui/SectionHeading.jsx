import { cn } from '../../lib/utils';
import { Reveal } from './Reveal';
import { RiseText } from './RiseText';

export function Eyebrow({ children, tone = 'light', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em]',
        tone === 'dark' ? 'text-white/60' : 'text-ink/60',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn('eyebrow-dot relative size-1.5 rounded-full', tone === 'dark' ? 'bg-volt' : 'bg-azure-500')}
      />
      {children}
    </span>
  );
}

export function SectionHeading({ id, eyebrow, title, description, align = 'center', tone = 'light', className, children }) {
  const centered = align === 'center';
  return (
    <div className={cn('flex flex-col gap-5', centered ? 'items-center text-center' : 'items-start text-left', className)}>
      {eyebrow && (
        <Reveal>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <div>
        <Reveal
          as="h2"
          variant="words"
          delay={80}
          id={id}
          className={cn(
            'text-balance text-[34px] font-medium leading-[1.04] tracking-[-0.04em] sm:text-[44px] lg:text-[54px]',
            centered && 'mx-auto max-w-[17ch]',
            tone === 'dark' ? 'text-white' : 'text-ink',
          )}
        >
          <RiseText text={title} />
        </Reveal>
      </div>
      {description && (
        <Reveal delay={160}>
          <p
            className={cn(
              'text-pretty max-w-xl text-[15px] leading-relaxed sm:text-[17px]',
              centered && 'mx-auto',
              tone === 'dark' ? 'text-white/60' : 'text-muted',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
