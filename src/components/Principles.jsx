import { ArrowRight, X } from 'lucide-react';
import { principles } from '../lib/content';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SheetPlate } from './ui/SheetPlate';

export function Principles() {
  return (
    <section aria-labelledby="principles-title" className="px-2 sm:px-3">
      <div className="relative isolate rounded-[28px] py-20 text-white sm:rounded-[36px] sm:py-28">
        <SheetPlate
          close
          className="bg-ink bg-[radial-gradient(70%_50%_at_85%_0%,rgba(212,245,92,0.12),transparent_70%),radial-gradient(60%_50%_at_0%_100%,rgba(42,130,238,0.2),transparent_70%)]"
        />
        <div className="leave mx-auto grid w-full max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              id="principles-title"
              align="left"
              tone="dark"
              eyebrow="Our promise"
              title="What we don't do."
              description="Clear principles keep every project honest — and keep you in control of your business."
            />
          </div>
          <ol className="border-t border-white/10">
            {principles.map((principle, index) => (
              <Reveal
                as="li"
                key={principle.dont}
                delay={index * 60}
                className="lit-row glint group relative grid grid-cols-[auto_minmax(0,1fr)] [--glint:rgb(212_245_92/0.9)] gap-x-5 border-b border-white/10 py-7 sm:gap-x-8 sm:py-9"
              >
                <span className="lit pt-2 font-mono text-[11px] tracking-[0.16em] text-white/35">0{index + 1}</span>
                <div className="lit">
                  <p className="flex items-start gap-3.5 text-[22px] font-medium leading-tight tracking-[-0.03em] sm:text-[30px]">
                    <span
                      aria-hidden="true"
                      className="draw mt-[0.18em] grid size-7 shrink-0 place-items-center rounded-full bg-rose-500/15 text-rose-400 transition-transform duration-500 ease-out-expo group-hover:rotate-90 sm:size-8"
                    >
                      <X className="size-4" strokeWidth={2.6} />
                    </span>
                    {principle.dont}
                  </p>
                  <p className="mt-3 flex items-center gap-2.5 pl-[42px] text-[15px] text-volt sm:pl-[46px] sm:text-[17px]">
                    <ArrowRight
                      className="size-4 shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    {principle.instead}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
