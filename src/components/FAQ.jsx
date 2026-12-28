import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { contact, faqs } from '../lib/content';
import { cn } from '../lib/utils';
import { PillLink } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

function FaqItem({ faq, open, onToggle, delay }) {
  const id = useId();
  const buttonId = `${id}-question`;
  const panelId = `${id}-answer`;

  return (
    <Reveal delay={delay} className="glint relative border-b border-line">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[17px] font-medium tracking-[-0.015em] text-ink sm:text-[19px]"
        >
          <span className="transition-[translate] duration-500 ease-out-expo group-hover:translate-x-1">{faq.question}</span>
          <span
            aria-hidden="true"
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,rotate] duration-500 ease-out-expo',
              open ? 'rotate-45 border-ink bg-ink text-white' : 'border-line text-ink group-hover:border-ink/30',
            )}
          >
            <Plus className="size-4" strokeWidth={2.2} />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <p
            className={cn(
              'transition-[translate] duration-700 ease-out-expo',
              !open && '-translate-y-2',
              'max-w-[62ch] pb-7 pr-12 text-[15.5px] leading-relaxed text-muted',
            )}
          >
            {faq.answer}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative pb-24 sm:pb-32">
      <div className="leave mx-auto grid w-full max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Everything you need to know before automating your business. Can't find your answer? We reply fast on WhatsApp."
          />
          <Reveal delay={200} className="mt-8 flex flex-wrap gap-3">
            <PillLink href={contact.whatsappUrl} variant="ink" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </PillLink>
            <PillLink href={`mailto:${contact.email}`} variant="light" icon={false}>
              Email us
            </PillLink>
          </Reveal>
        </div>

        <div className="border-t border-line">
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              delay={Math.min(index, 5) * 60}
              open={openIndex === index}
              onToggle={() => setOpenIndex((current) => (current === index ? -1 : index))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
