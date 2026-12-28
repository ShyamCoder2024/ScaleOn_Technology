import {
  BadgeCheck,
  Briefcase,
  Building2,
  Clock3,
  Factory,
  ShoppingBag,
  Stethoscope,
  Store,
  Truck,
  UsersRound,
  UtensilsCrossed,
} from 'lucide-react';
import { industries } from '../lib/content';
import { Reveal } from './ui/Reveal';

const ICONS = {
  'Clinics & Healthcare': Stethoscope,
  'Restaurants & Cafes': UtensilsCrossed,
  'Real Estate Firms': Building2,
  'Service Agencies': Briefcase,
  'Retail Stores': Store,
  Logistics: Truck,
  Manufacturing: Factory,
  'E-commerce': ShoppingBag,
};

const TRUST = [
  { icon: Clock3, label: 'Live in 2–4 weeks' },
  { icon: UsersRound, label: 'No extra staff needed' },
  { icon: BadgeCheck, label: '100% free automation plan' },
];

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="relative py-12 sm:py-16">
      <Reveal className="mx-auto flex w-full max-w-[1240px] flex-col items-center gap-5 px-5 text-center sm:px-8 xl:flex-row xl:justify-between xl:text-left">
        <h2
          id="industries-title"
          className="text-balance font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink/55 xl:whitespace-nowrap"
        >
          Built for businesses that run on calls, WhatsApp &amp; spreadsheets
        </h2>
        <ul className="cascade flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink/75">
          {TRUST.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 whitespace-nowrap">
              <Icon className="size-3.5 text-azure-600" strokeWidth={2.2} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal variant="fade" delay={120} className="hover-pause mask-fade-x relative mt-9 overflow-hidden sm:mt-11">
        <div className="marquee-drift">
          <ul className="flex w-max animate-marquee items-center">
            {[...industries, ...industries].map((name, index) => {
              const Icon = ICONS[name];
              const duplicate = index >= industries.length;
              return (
                <li
                  key={`${name}-${index}`}
                  aria-hidden={duplicate || undefined}
                  className="group flex shrink-0 items-center gap-3 px-6 text-[22px] font-medium tracking-[-0.03em] text-ink/30 transition-colors duration-500 hover:text-ink sm:px-9 sm:text-[28px]"
                >
                  <Icon
                    className="size-6 text-ink/25 transition-colors duration-500 group-hover:text-azure-600 sm:size-7"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  {name}
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
