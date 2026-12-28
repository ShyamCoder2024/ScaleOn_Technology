import { ArrowUp, Instagram, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { LOCKUP_SRC } from '../lib/brandPaths';
import { contact, footer } from '../lib/content';
import { Logo } from './ui/Logo';
import { Reveal } from './ui/Reveal';

const SOCIALS = [
  { label: 'Scaleon Technology on LinkedIn', href: contact.linkedin, icon: Linkedin },
  { label: 'Scaleon Technology on Instagram', href: contact.instagram, icon: Instagram },
];

const heading = 'font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/40';
const link = 'text-[15px] text-white/70 transition-colors duration-300 hover:text-white';

export function Footer() {
  return (
    <footer className="px-2 pb-2 pt-2 sm:px-3 sm:pb-3 sm:pt-3">
      <div className="relative overflow-hidden rounded-[28px] bg-ink text-white sm:rounded-[36px]">
        <div className="mx-auto w-full max-w-[1240px] px-5 pt-16 sm:px-8 sm:pt-20">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-10">
            <Reveal>
              <Logo tone="light" loading="lazy" className="h-9 sm:h-10" />
              <p className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-white/55">{footer.tagline}</p>
              <ul className="mt-7 flex gap-2.5">
                {SOCIALS.map(({ label, href, icon: Icon }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid size-11 place-items-center rounded-full bg-white/[0.06] text-white/70 ring-1 ring-white/10 transition-[background-color,color,scale] duration-300 hover:bg-white hover:text-ink active:scale-90"
                    >
                      <Icon className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            {footer.columns.map((column, index) => (
              <Reveal as="nav" key={column.title} delay={(index + 1) * 80} aria-label={column.title}>
                <p className={heading}>{column.title}</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} className={link}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}

            <Reveal delay={240}>
              <p className={heading}>Contact</p>
              <ul className="mt-5 flex flex-col gap-3.5">
                <li>
                  <a href={`mailto:${contact.email}`} className={`${link} inline-flex items-center gap-3`}>
                    <Mail className="size-4 shrink-0 text-volt" strokeWidth={2} aria-hidden="true" />
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${link} inline-flex items-center gap-3`}
                  >
                    <MessageCircle className="size-4 shrink-0 text-volt" strokeWidth={2} aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </li>
                <li className="inline-flex items-center gap-3 text-[15px] text-white/70">
                  <MapPin className="size-4 shrink-0 text-volt" strokeWidth={2} aria-hidden="true" />
                  {contact.location}
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="mt-16 flex flex-col-reverse items-start gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40">
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Scaleon Technology. All rights
              reserved.
            </p>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp
                className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none select-none px-5 pb-5 sm:px-8 sm:pb-8">
          <img
            src={LOCKUP_SRC.light}
            alt=""
            width="1202"
            height="239"
            loading="lazy"
            decoding="async"
            className="wordmark-rise mx-auto w-full max-w-[1240px] opacity-[0.06]"
          />
        </div>
      </div>
    </footer>
  );
}
