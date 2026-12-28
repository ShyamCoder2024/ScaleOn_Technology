import { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { problems, solutions } from '../lib/content';
import { cn } from '../lib/utils';
import { Mark } from './ui/Logo';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SheetPlate } from './ui/SheetPlate';

// Each problem maps to the solution with the same index. Hovering or tapping
// a row highlights its pair on the other card (visual only).
function Row({ index, active, onActivate, tone, children }) {
  const isActive = active === index;
  const dark = tone === 'dark';
  return (
    <li
      onPointerEnter={() => onActivate(index)}
      onClick={() => onActivate(index)}
      className={cn(
        'flex cursor-default items-center gap-4 rounded-2xl px-4 py-4 text-[15px] leading-snug transition-[background-color,translate,color,box-shadow] duration-500 ease-out-expo sm:text-[16px]',
        dark ? 'text-white/70' : 'text-ink/65',
        isActive &&
          (dark
            ? 'translate-x-1 bg-white/[0.07] text-white'
            : '-translate-x-1 bg-white text-ink shadow-[0_10px_30px_-18px_rgba(10,10,11,0.35)]'),
      )}
    >
      <span
        aria-hidden="true"
        style={{ '--d': `${index * 80}ms` }}
        className={cn(
          'draw grid size-8 shrink-0 place-items-center rounded-full transition-[scale] duration-500 ease-out-expo',
          dark ? 'bg-volt text-ink' : 'bg-rose-100 text-rose-500',
          isActive && 'scale-110',
        )}
      >
        {dark ? <Check className="size-4" strokeWidth={2.6} /> : <X className="size-4" strokeWidth={2.6} />}
      </span>
      <span className="flex-1">{children}</span>
      <span aria-hidden="true" className="font-mono text-[11px] tracking-[0.14em] opacity-40">
        0{index + 1}
      </span>
    </li>
  );
}

export function ProblemSolution() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="problem-title" className="px-2 sm:px-3">
      <div className="relative isolate rounded-[28px] py-20 sm:rounded-[36px] sm:py-28">
        <SheetPlate close className="bg-mist" />
        <div className="leave mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <SectionHeading
            id="problem-title"
            eyebrow="The problem"
            title="Stop losing revenue to manual work."
            description="Missed calls, forgotten follow-ups and scattered spreadsheets quietly add up. Here is what changes when your operations run on ScaleOn."
          />

          <div className="mt-14 grid items-stretch gap-4 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_72px_minmax(0,1fr)] lg:gap-0">
            <Reveal variant="scale" className="rounded-[28px] bg-white/60 p-3 ring-1 ring-ink/[0.06] sm:p-4">
              <div className="flex items-center justify-between px-4 pb-3 pt-4">
                <h3 className="text-[20px] font-medium tracking-[-0.02em]">Without automation</h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-rose-500">Leaking revenue</span>
              </div>
              <ul className="cascade flex flex-col gap-1">
                {problems.map((problem, index) => (
                  <Row key={problem} index={index} active={active} onActivate={setActive}>
                    {problem}
                  </Row>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="fade" delay={60} aria-hidden="true" className="relative flex items-center justify-center py-1 lg:py-0">
              <span className="absolute inset-x-1/2 inset-y-0 hidden w-px -translate-x-1/2 bg-ink/10 lg:block" />
              <span className="pop relative grid size-12 rotate-90 place-items-center rounded-full bg-ink text-volt shadow-[0_10px_30px_-10px_rgba(10,10,11,0.5)] lg:rotate-0">
                <ArrowRight className="size-5" strokeWidth={2.2} />
              </span>
            </Reveal>

            <Reveal variant="scale" delay={120} className="relative overflow-hidden rounded-[28px] bg-ink p-3 text-white sm:p-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(42,130,238,0.45),transparent)]"
              />
              <div className="relative flex items-center justify-between px-4 pb-3 pt-4">
                <h3 className="flex items-center gap-2.5 text-[20px] font-medium tracking-[-0.02em]">
                  <Mark tone="light" className="size-6" />
                  With ScaleOn
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-volt">Running 24/7</span>
              </div>
              <ul className="cascade relative flex flex-col gap-1">
                {solutions.map((solution, index) => (
                  <Row key={solution} index={index} active={active} onActivate={setActive} tone="dark">
                    {solution}
                  </Row>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
