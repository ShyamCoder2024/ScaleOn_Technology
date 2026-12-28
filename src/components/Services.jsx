import { LayoutDashboard, PhoneCall, UsersRound, Workflow } from 'lucide-react';
import { services } from '../lib/content';
import { cn } from '../lib/utils';
import { CallingUI, CrmUI, CustomUI, SaasUI } from './services/MiniUIs';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

const VISUALS = {
  calling: { icon: PhoneCall, ui: CallingUI, span: 'lg:col-span-7' },
  crm: { icon: UsersRound, ui: CrmUI, span: 'lg:col-span-5' },
  saas: { icon: LayoutDashboard, ui: SaasUI, span: 'lg:col-span-5' },
  custom: { icon: Workflow, ui: CustomUI, span: 'lg:col-span-7' },
};

function ServiceCard({ service, index }) {
  const { icon: Icon, ui: Ui } = VISUALS[service.id];
  return (
    <TiltCard
      as="article"
      max={3}
      className="flex h-full flex-col rounded-[28px] border border-line bg-white p-6 [--edge-inset:-1px] transition-[transform,box-shadow] duration-700 ease-out-expo hover:shadow-[0_30px_60px_-34px_rgba(10,10,11,0.35)] sm:p-8"
    >
      <div className="flex items-start justify-between">
        <span className="pop grid size-12 place-items-center rounded-2xl bg-volt text-ink transition-transform duration-700 ease-out-expo group-hover/tilt:-rotate-6">
          <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="font-mono text-[11px] tracking-[0.16em] text-ink/35">0{index + 1}</span>
      </div>
      <h3 className="mt-7 text-[24px] font-medium leading-tight tracking-[-0.03em] sm:text-[28px]">{service.title}</h3>
      <p className="mt-3 max-w-[48ch] text-pretty text-[15px] leading-relaxed text-muted">{service.description}</p>
      <ul className="cascade mt-5 flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-line px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink/60"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-auto pt-8">
        <div className="h-[200px] overflow-hidden rounded-[20px] bg-mist ring-1 ring-ink/[0.04] sm:h-[210px]">
          <Ui />
        </div>
      </div>
    </TiltCard>
  );
}

export function Services() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="relative py-24 sm:py-32">
      <div className="leave mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          id="solutions-title"
          eyebrow="Our solutions"
          title="Systems that run your business while you sleep."
          description="Four ways we put AI to work inside your business — each one built around how you already operate."
        />
        <div className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-12">
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              variant="scale"
              delay={(index % 2) * 110}
              className={cn(VISUALS[service.id].span)}
            >
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
