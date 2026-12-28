import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { contact, navLinks } from '../lib/content';
import { cn } from '../lib/utils';
import { PillLink } from './ui/Button';
import { Logo } from './ui/Logo';

const EASE = [0.16, 1, 0.3, 1];

function useScrollState() {
  const [state, setState] = useState({ scrolled: false, hidden: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      setState((prev) => {
        const scrolled = y > 32;
        let hidden = prev.hidden;
        if (Math.abs(delta) > 6) hidden = delta > 0 && y > window.innerHeight * 0.85;
        return prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden };
      });
      if (Math.abs(delta) > 6) lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return state;
}

function useActiveSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const targets = ['top', ...navLinks.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id === 'top' ? null : entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return active;
}

function MenuIcon({ open }) {
  return (
    <span aria-hidden="true" className="relative block h-3 w-4">
      <span
        className={cn(
          'absolute left-0 top-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500 ease-out-expo',
          open && 'translate-y-[5.25px] rotate-45',
        )}
      />
      <span
        className={cn(
          'absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500 ease-out-expo',
          open && '-translate-y-[5.25px] -rotate-45',
        )}
      />
    </span>
  );
}

function MobileMenu({ open, onClose, active, buttonRef }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    const trigger = buttonRef.current;
    panelRef.current?.querySelector('a')?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusables = [trigger, ...panelRef.current.querySelectorAll('a[href], button')].filter(Boolean);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onDesktop = (event) => event.matches && onClose();

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktop);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktop);
      trigger?.focus({ preventScroll: true });
    };
  }, [open, onClose, buttonRef]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 -z-10 bg-ink/25 backdrop-blur-[3px] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.div
            key="panel"
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-x-3 top-[76px] max-h-[calc(100svh-92px)] overflow-y-auto rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(10,10,11,0.45)] ring-1 ring-ink/5 sm:inset-x-5 sm:top-[84px] lg:hidden"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.25 } }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.06 + index * 0.045, ease: EASE }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={onClose}
                      aria-current={active === link.id ? 'true' : undefined}
                      className="group flex items-baseline justify-between border-b border-line py-4 text-[28px] font-medium tracking-[-0.03em] text-ink"
                    >
                      <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                        {link.label}
                      </span>
                      <span
                        className={cn(
                          'font-mono text-[11px] tracking-[0.16em]',
                          active === link.id ? 'text-azure-600' : 'text-ink/35',
                        )}
                      >
                        0{index + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="mt-6 grid gap-2.5"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            >
              <PillLink href="#contact" variant="volt" magnetic={false} onClick={onClose} className="justify-between">
                Get your free plan
              </PillLink>
              <PillLink
                href={contact.whatsappUrl}
                variant="light"
                magnetic={false}
                target="_blank"
                rel="noopener noreferrer"
                className="justify-between"
              >
                Chat on WhatsApp
              </PillLink>
              <a
                href={`mailto:${contact.email}`}
                className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50"
              >
                {contact.email}
              </a>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const { scrolled, hidden } = useScrollState();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const solid = scrolled || open;
  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[translate] duration-500 ease-out-expo',
        hidden && !open && '-translate-y-[130%]',
      )}
    >
      <div className="header-in px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={cn(
            'relative mx-auto flex h-14 items-center justify-between gap-4 rounded-full pl-4 pr-2 transition-[max-width,background-color,box-shadow] duration-700 ease-out-expo sm:h-[60px] sm:pl-6',
            solid
              ? 'max-w-[1120px] bg-white/80 shadow-[0_12px_40px_-18px_rgba(10,10,11,0.35)] ring-1 ring-ink/[0.06] backdrop-blur-xl'
              : 'max-w-[1320px] bg-transparent',
          )}
        >
          <a
            href="#top"
            aria-label="Scaleon Technology — back to top"
            className="relative block h-7 w-[156px] shrink-0 sm:h-8 sm:w-[178px]"
          >
            <Logo
              tone="light"
              alt=""
              loading="eager"
              className={cn('absolute inset-0 h-full transition-opacity duration-500', solid && 'opacity-0')}
            />
            <Logo
              tone="dark"
              alt=""
              loading="eager"
              className={cn('absolute inset-0 h-full transition-opacity duration-500', !solid && 'opacity-0')}
            />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'relative isolate block rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300',
                        solid ? 'text-ink/55 hover:text-ink' : 'text-white/75 hover:text-white',
                        isActive && (solid ? 'text-ink' : 'text-white'),
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className={cn('absolute inset-0 -z-10 rounded-full', solid ? 'bg-ink/[0.06]' : 'bg-white/15')}
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        />
                      )}
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <PillLink
              href="#contact"
              variant={solid ? 'ink' : 'light'}
              className="hidden h-11 pl-5 text-[11px] sm:inline-flex"
            >
              Let&apos;s talk
            </PillLink>
            <button
              ref={buttonRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={cn(
                'grid size-11 place-items-center rounded-full transition-[background-color,color,scale] duration-500 active:scale-90 active:duration-150 lg:hidden',
                solid ? 'bg-ink text-white' : 'glass-dark text-white',
              )}
            >
              <MenuIcon open={open} />
            </button>
          </div>
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-x-8 bottom-0 h-px overflow-hidden rounded-full transition-opacity duration-500',
              solid && !open ? 'opacity-100' : 'opacity-0',
            )}
          >
            <span className="page-progress h-full w-full bg-azure-500" />
          </span>
        </div>
      </div>

      <MobileMenu open={open} onClose={closeMenu} active={active} buttonRef={buttonRef} />
    </header>
  );
}
