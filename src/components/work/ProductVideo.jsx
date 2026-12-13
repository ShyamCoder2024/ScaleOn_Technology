import { useEffect, useRef, useState } from 'react';
import { useHydrated, useReducedMotionPref } from '../../lib/hooks';
import { cn } from '../../lib/utils';

const saveData = () => typeof navigator !== 'undefined' && Boolean(navigator.connection?.saveData);

// Goes up whenever the walkthroughs are re-recorded, so a browser never plays
// a copy of an older recording it saved.
const V = '?v=2';

// Walkthrough video with its poster as the baseline. The <video> is only
// created near the viewport and only plays while visible, so a page full of
// products costs nothing until the visitor actually reaches them. Reduced
// motion and Data Saver keep the poster; `interactive` swaps autoplay for
// native controls instead.
export function ProductVideo({ product, large = false, interactive = false, playThreshold = 0.35, onVideo, className }) {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const hydrated = useHydrated();
  const reduced = useReducedMotionPref();
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined');
  const [playing, setPlaying] = useState(false);

  const still = reduced || saveData();
  const showVideo = hydrated && near && (!still || interactive);
  const autoplay = !still;
  const width = large && typeof window !== 'undefined' && window.innerWidth >= 768 ? 1280 : 720;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 200px' },
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!showVideo || !video) return undefined;
    onVideo?.(video);
    if (!autoplay) return () => onVideo?.(null);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: playThreshold },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      onVideo?.(null);
    };
  }, [showVideo, autoplay, playThreshold, onVideo]);

  return (
    <div ref={wrapperRef} className={cn('relative aspect-[4/3] overflow-hidden', className)}>
      <img
        src={`/work/${product.id}-720.webp${V}`}
        srcSet={`/work/${product.id}-720.webp${V} 720w, /work/${product.id}-1280.webp${V} 1280w`}
        sizes={large ? '(min-width: 1024px) 620px, 92vw' : '(min-width: 1024px) 380px, 84vw'}
        width={1280}
        height={960}
        loading="lazy"
        decoding="async"
        alt={`${product.name} — ${product.category.toLowerCase()} dashboard`}
        className="absolute inset-0 size-full object-cover"
      />
      {showVideo && (
        <video
          ref={videoRef}
          src={`/work/${product.id}-${width}.mp4${V}`}
          poster={`/work/${product.id}-${width}.webp${V}`}
          muted
          loop
          playsInline
          preload={autoplay ? 'auto' : 'none'}
          controls={!autoplay}
          aria-label={`${product.name} walkthrough`}
          onPlaying={() => setPlaying(true)}
          className={cn(
            'absolute inset-0 size-full object-cover transition-opacity duration-500',
            playing || !autoplay ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  );
}
