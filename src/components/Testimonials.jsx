import { Quote } from 'lucide-react';
import { testimonials } from '../lib/content';
import { cn } from '../lib/utils';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const AVATAR_TONES = ['bg-azure-100 text-azure-700', 'bg-volt text-ink', 'bg-ink text-white', 'bg-mist text-ink'];

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

function TestimonialCard({ testimonial, index, className, ...props }) {
  return (
    <figure className={cn('rounded-[24px] border border-line bg-white p-6 sm:p-7', className)} {...props}>
      <Quote className="size-5 text-azure-500" strokeWidth={2} aria-hidden="true" />
      <blockquote className="mt-4 text-pretty text-[15.5px] leading-relaxed text-ink/80">{testimonial.text}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'grid size-10 shrink-0 place-items-center rounded-full text-[13px] font-semibold',
            AVATAR_TONES[index % AVATAR_TONES.length],
          )}
        >
          {initials(testimonial.name)}
        </span>
        <span className="leading-tight">
          <span className="block text-[14.5px] font-medium">{testimonial.name}</span>
          <span className="mt-0.5 block text-[13px] text-muted">{testimonial.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

const COLUMNS = [
  { items: [0, 1, 2], duration: '46s' },
  { items: [3, 4, 5], duration: '58s', reverse: true },
  { items: [6, 7, 8], duration: '52s' },
];

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="relative py-24 sm:py-32">
      <div className="leave mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Testimonials"
          title="Trusted by growing Indian businesses."
          description="From textile manufacturers to coaching centres — here is what owners say after automating their operations."
        />

        {/* Phones & tablets: swipeable row with every testimonial. */}
        <Reveal className="mt-12 lg:hidden">
          <ul className="scrollbar-none -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8">
            {testimonials.map((testimonial, index) => (
              <li key={testimonial.name} className="w-[84%] shrink-0 snap-center sm:w-[46%]">
                <TestimonialCard testimonial={testimonial} index={index} className="h-full" />
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Desktop: three slow vertical columns (pause on hover). */}
        <Reveal
          variant="fade"
          className="hover-pause mask-fade-y relative mt-16 hidden h-[720px] grid-cols-3 gap-4 overflow-hidden lg:grid"
        >
          {COLUMNS.map((column, columnIndex) => (
            <div key={columnIndex} className="overflow-hidden">
              <div
                className="scroll-column flex flex-col"
                style={{ '--dur': column.duration, animationDirection: column.reverse ? 'reverse' : undefined }}
              >
                {[...column.items, ...column.items].map((itemIndex, position) => (
                  <div key={position} className="pb-4" aria-hidden={position >= column.items.length || undefined}>
                    <TestimonialCard testimonial={testimonials[itemIndex]} index={itemIndex} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
