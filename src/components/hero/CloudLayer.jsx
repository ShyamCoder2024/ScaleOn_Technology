import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

// Each layer is a horizontal strip of the 2400×900 cloud canvas. Layers are
// sized by both frame width and viewport height, so clouds keep a natural
// scale on narrow phones and tall tablets alike.
const LAYERS = {
  far: { height: 320, drift: '90s', className: 'bottom-[15%] sm:bottom-[13%]' },
  mid: { height: 636, drift: '70s', className: 'bottom-[1%] sm:bottom-[2%] lg:-bottom-[2%]' },
  near: { height: 465, drift: '55s', className: '-bottom-[4%] sm:-bottom-[6%] lg:-bottom-[17%]' },
};

export function CloudLayer({ layer, x, y, priority = false }) {
  const config = LAYERS[layer];
  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className={cn(
        'pointer-events-none absolute left-1/2 w-[max(210%,120svh)] -translate-x-1/2 sm:w-[max(150%,130svh)] lg:w-[max(112%,150svh)]',
        config.className,
      )}
    >
      <div className="cloud-drift" style={{ '--drift': config.drift }}>
        <img
          src={`/hero/clouds-${layer}-1200.webp`}
          srcSet={`/hero/clouds-${layer}-1200.webp 1200w, /hero/clouds-${layer}-2400.webp 2400w`}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 150vw, 112vw"
          width="2400"
          height={config.height}
          alt=""
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className="block h-auto w-full select-none"
          draggable="false"
        />
      </div>
    </motion.div>
  );
}
