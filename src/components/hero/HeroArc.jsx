import { motion } from 'framer-motion';
import {
  AgentCard,
  AutomationCard,
  CalendarCard,
  ConversionsCard,
  NoShowsCard,
  PipelineCard,
  WhatsAppCard,
} from './HeroCards';

// `i` is the seat on the arc (0 = centre). The outermost seats hide on phones.
const HERO_CARDS = [
  { i: -3, Card: CalendarCard },
  { i: -2, Card: WhatsAppCard },
  { i: -1, Card: ConversionsCard },
  { i: 0, Card: AgentCard },
  { i: 1, Card: AutomationCard },
  { i: 2, Card: NoShowsCard },
  { i: 3, Card: PipelineCard },
];

// Cards sit on the inside of a large cylinder (CSS 3D). The outer layers are
// split so the pointer/scroll tilt, the idle sway and the cylinder offset
// never fight over the same `transform`.
export function HeroArc({ rotateX, rotateY, y }) {
  return (
    <motion.div
      aria-hidden="true"
      style={{ y }}
      className="arc-stage pointer-events-none relative mt-10 h-[calc(var(--card-h)+56px)] w-full select-none sm:mt-12 short:mt-8"
    >
      <motion.div style={{ rotateX, rotateY }} className="arc-3d absolute inset-x-0 top-4">
        <div className="arc-3d arc-sway absolute inset-0">
          <div className="arc-3d arc-offset absolute inset-0">
            {HERO_CARDS.map(({ i, Card }) => (
              <div
                key={i}
                className="arc-slot arc-3d"
                data-edge={Math.abs(i) === 3}
                style={{ '--i': i, '--order': Math.abs(i) }}
              >
                <div
                  className="arc-float h-full"
                  style={{ '--float-dur': `${6.4 + Math.abs(i) * 0.7}s`, '--float-delay': `${i * -0.85}s` }}
                >
                  <div className="arc-face h-full">
                    <Card />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
