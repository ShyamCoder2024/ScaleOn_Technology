import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { contact } from '../../lib/content';
import { PillLink } from '../ui/Button';
import { BeatSteps } from './BeatSteps';
import { ProductVideo } from './ProductVideo';

const whatsappFor = (product) =>
  `${contact.whatsappUrl.split('?')[0]}?text=${encodeURIComponent(`Hi, I'd like a demo of ${product.name} (${product.category}).`)}`;

// Full-size walkthrough in a native modal <dialog>: focus is trapped and
// Escape closes it without extra code. Arrow keys step through products.
export function ProductDialog({ products, index, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const [video, setVideo] = useState(null);
  const product = index == null ? null : products[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (product && !dialog.open) dialog.showModal();
    if (!product && dialog.open) dialog.close();
    if (!product) return undefined;

    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (event) => {
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onNavigate]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-[100dvh] w-full max-w-[1180px] overflow-y-auto overscroll-contain bg-transparent p-2 text-white backdrop:bg-ink/80 backdrop:backdrop-blur-sm sm:p-5"
    >
      {product && (
        <div key={product.id} className="dialog-in relative overflow-hidden rounded-[24px] bg-ink-2 ring-1 ring-white/10 lg:grid lg:grid-cols-[1.45fr_1fr]">
          <div
            className="relative p-2 sm:p-4"
            style={{ background: `radial-gradient(80% 80% at 30% 20%, ${product.accent}33, transparent 70%)` }}
          >
            <ProductVideo product={product} large interactive playThreshold={0.1} onVideo={setVideo} className="rounded-[16px] sm:rounded-[20px]" />
          </div>
          <div className="flex flex-col p-5 sm:p-8">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60 lg:min-h-10">
              <span className="size-1.5 rounded-full" style={{ background: product.accent }} />
              {product.category}
              <span className="text-white/30">
                · {String(index + 1).padStart(2, '0')}/{products.length}
              </span>
            </span>
            <p className="mt-6 text-[13px] font-medium text-white/50">{product.name}</p>
            <h2 id="product-dialog-title" className="mt-1 text-balance text-[26px] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[32px]">
              {product.title}
            </h2>
            <p className="mt-4 text-pretty text-[15px] leading-relaxed text-white/60">{product.description}</p>
            <BeatSteps beats={product.beats} accent={product.accent} video={video} className="mt-6" />
            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-8">
              <PillLink href={whatsappFor(product)} target="_blank" rel="noopener noreferrer" magnetic={false}>
                Get a demo
              </PillLink>
              {product.link && (
                <PillLink href={product.link} variant="glass" target="_blank" rel="noopener noreferrer" magnetic={false}>
                  Live project
                </PillLink>
              )}
            </div>
          </div>

          <div className="absolute right-3 top-3 flex gap-2 sm:right-5 sm:top-5 lg:right-8 lg:top-8">
            <DialogButton label="Previous product" onClick={() => onNavigate(-1)}>
              <ArrowLeft className="size-4" strokeWidth={2.2} />
            </DialogButton>
            <DialogButton label="Next product" onClick={() => onNavigate(1)}>
              <ArrowRight className="size-4" strokeWidth={2.2} />
            </DialogButton>
            <DialogButton label="Close" onClick={onClose}>
              <X className="size-4" strokeWidth={2.2} />
            </DialogButton>
          </div>
        </div>
      )}
    </dialog>
  );
}

function DialogButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full bg-ink/70 text-white ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
    >
      {children}
    </button>
  );
}
