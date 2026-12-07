import { useEffect, useRef } from 'react';
import { observeReveal } from '../../lib/reveal';

export function Reveal({ as: Tag = 'div', delay = 0, variant, style, children, ...props }) {
  const ref = useRef(null);

  useEffect(() => observeReveal(ref.current), []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant ?? ''}
      style={delay ? { ...style, '--reveal-delay': `${delay}ms` } : style}
      {...props}
    >
      {children}
    </Tag>
  );
}
