import { ArrowUpRight, Briefcase, Building2, Rocket, Stethoscope, UtensilsCrossed } from 'lucide-react';
import { audiences, contact } from '../lib/content';
import { PillLink } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

const ICONS = {
  clinics: Stethoscope,
  realestate: Building2,
  restaurants: UtensilsCrossed,
  agencies: Briefcase,
  founders: Rocket,
};

function AudienceCard({ audience }) {
  const Icon = ICONS[audience.id];
  return (
    <TiltCard
      as="article"
      max={4}
      className="flex h-full min-h-[230px] flex-col rounded-[28px] border border-line bg-white p-6 [--edge-inset:-1px] transition-[transform,border-color,box-shadow] duration-700 ease-out-expo hover:border-azure-200 hover:shadow-[0_30px_60px_-36px_rgba(21,105,226,0.45)] sm:p-7"
    >
      <div className="flex items-start justify-between">
        <span className="pop grid size-12 place-items-center rounded-2xl bg-mist text-ink transition-colors duration-500 group-hover/tilt:bg-azure-500 group-hover/tilt:text-white">
          <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
        </span>
        <ArrowUpRight
          className="size-5 text-ink/25 transition-[rotate,color] duration-500 ease-out-expo group-hover/tilt:rotate-45 group-hover/tilt:text-azure-600"
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>
      <h3 className="mt-12 text-[22px] font-medium tracking-[-0.03em]">{audience.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{audience.description}</p>
    </TiltCard>
  );
}

export function Audience() {
  return (
    <section id="who-we-help" aria-labelledby="audience-title" className="relative pb-24 sm:pb-32">
      <div className="leave mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          id="audience-title"
          eyebrow="Who we help"
          title="Built for businesses like yours."
          description="If your business runs on calls, WhatsApp, Excel or manual follow-ups — this is built for you."
        />
        <div className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience, index) => (
            <Reveal key={audience.id} variant="scale" delay={(index % 3) * 90}>
              <AudienceCard audience={audience} />
            </Reveal>
          ))}
          <Reveal variant="scale" delay={180}>
            <div className="relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-[28px] bg-volt p-6 text-ink sm:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border-[28px] border-ink/[0.06]"
              />
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink/60">Not on the list?</p>
              <p className="mt-auto pt-8 text-[22px] font-medium leading-snug tracking-[-0.03em]">
                If it runs on calls, WhatsApp or spreadsheets, we can automate it.
              </p>
              <PillLink
                href={contact.whatsappUrl}
                variant="ink"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 self-start"
              >
                Ask us on WhatsApp
              </PillLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
