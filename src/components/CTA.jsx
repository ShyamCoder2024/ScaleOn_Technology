import { contact, cta } from '../lib/content';
import { PillLink } from './ui/Button';
import { Mark } from './ui/Logo';
import { Reveal } from './ui/Reveal';
import { RiseText } from './ui/RiseText';
import { SheetPlate } from './ui/SheetPlate';
import { Mark3D } from './cta/Mark3D';

function StrategyCallCard() {
  return (
    <div className="rounded-[26px] bg-white/85 p-5 text-ink shadow-[0_30px_60px_-30px_rgba(9,44,110,0.6)] ring-1 ring-white backdrop-blur-xl sm:p-6">
      <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-azure-600">15-minute call</p>
      <h3 className="mt-2 text-[22px] font-medium tracking-[-0.03em]">{cta.call.title}</h3>
      <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{cta.call.description}</p>
      <div aria-hidden="true" className="mt-5 flex items-center gap-3 rounded-2xl bg-mist p-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[12px] font-semibold ring-1 ring-ink/5">
          You
        </span>
        <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-ink/10">
          <span className="flow-beam absolute inset-y-0 left-0 bg-[linear-gradient(90deg,transparent,#2a82ee,transparent)]" />
        </span>
        <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-ink">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-ink/40" />
          <Mark tone="light" className="relative size-5" />
        </span>
      </div>
      <PillLink
        href={contact.whatsappUrl}
        variant="ink"
        target="_blank"
        rel="noopener noreferrer"
        magnetic={false}
        className="mt-5 w-full justify-between"
      >
        Book on WhatsApp
      </PillLink>
    </div>
  );
}

export function CTA() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-2 sm:px-3">
      <div className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[36px]">
        <SheetPlate className="overflow-hidden">
          <div className="sky-gradient absolute inset-0" />
          <img
            src="/hero/clouds-near-1200.webp"
            srcSet="/hero/clouds-near-1200.webp 1200w, /hero/clouds-near-2400.webp 2400w"
            sizes="(max-width: 1023px) 100vw, 1240px"
            width="2400"
            height="465"
            alt=""
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute -bottom-[4%] left-1/2 w-[260%] max-w-none -translate-x-1/2 select-none sm:w-[170%] lg:-bottom-[10%] lg:left-auto lg:right-[-38%] lg:w-[110%] lg:translate-x-0 lg:[mask-image:linear-gradient(90deg,transparent,#000_24%)]"
          />
          <div className="grain absolute inset-0 opacity-35" />
        </SheetPlate>

        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-6 px-5 pb-14 pt-20 sm:px-8 sm:pb-20 sm:pt-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 lg:pb-24">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Reveal>
              <p className="glass-dark inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/90">
                <span className="size-2 rounded-full bg-volt" />
                {cta.eyebrow}
              </p>
            </Reveal>
            <div>
              <Reveal
                as="h2"
                variant="words"
                delay={80}
                id="contact-title"
                className="mt-6 max-w-[14ch] text-balance text-[40px] font-[440] leading-[1.02] tracking-[-0.045em] text-white sm:text-[56px] lg:text-[66px]"
              >
                <RiseText text={cta.title} />
              </Reveal>
            </div>
            <Reveal delay={160}>
              <p className="mt-6 max-w-[44ch] text-pretty text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
                {cta.description}
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
              <PillLink href={contact.whatsappUrl} variant="volt" target="_blank" rel="noopener noreferrer">
                Get your free plan
              </PillLink>
              <PillLink href={`mailto:${contact.email}`} variant="glass" icon={false}>
                Email us
              </PillLink>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/80">
                <span className="size-1.5 animate-blink rounded-full bg-volt" />
                {cta.note}
              </p>
            </Reveal>
          </div>

          <div className="relative mx-auto flex w-full max-w-[460px] flex-col lg:max-w-[540px]">
            <Mark3D className="aspect-square w-[78%] self-center lg:w-[76%] lg:self-start" />
            <Reveal
              variant="scale"
              delay={200}
              className="relative z-10 -mt-16 w-full sm:-mt-24 lg:-mt-36 lg:w-[330px] lg:self-end"
            >
              <StrategyCallCard />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
