import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/portfolio';
import { playSelect } from '../utils/sfx';
import { EASE_ENTER, VIEWPORT_ONCE } from '../utils/motion';

const CARD_DELAYS = [0, 0.065, 0.115];

interface ServicesSectionProps {
  onSelectService: (serviceMatch: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b-2 border-ink bg-canvas py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* 12-Column Editorial Split Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.3, ease: EASE_ENTER }}
          className="grid grid-cols-1 items-end gap-3 border-b-2 border-ink pb-6 sm:gap-4 sm:pb-8 md:grid-cols-12"
        >
          <div className="md:col-span-7">
            <p className="inline-flex items-center gap-2 font-arcade text-[9px] text-emerald">
              <span className="h-2 w-2 shrink-0 bg-emerald" aria-hidden="true" />
              <span>Freelance services</span>
            </p>
            <h2
              id="services-heading"
              className="font-pixel mt-2 text-[clamp(1.65rem,5vw,2.65rem)] font-bold leading-[1.1] text-ink sm:mt-3"
            >
              Clear scope, direct build
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary md:col-span-5 md:text-base">
            Work straight with the person designing, coding, and shipping your project: transparent pricing, fast iteration, and clean handover.
          </p>
        </motion.div>

        <p className="mt-4 font-mono-hud text-xs text-ink-muted lg:hidden">
          Swipe to compare 3 classes
        </p>

        {/* Horizontal Snap Carousel on Mobile; 3-Column Equal Grid on Desktop */}
        <div className="snap-track mt-3 flex gap-4 overflow-x-auto pb-2 lg:mt-10 lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-6 lg:overflow-visible lg:pb-0 xl:gap-8">
          {SERVICES.map((service, idx) => {
            const isFeatured = idx === 1;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.3,
                  delay: CARD_DELAYS[idx] ?? 0.115,
                  ease: EASE_ENTER,
                }}
                className="pixel-panel snap-item flex w-[calc(100%-1.5rem)] max-w-[340px] shrink-0 flex-col overflow-hidden lg:h-full lg:w-auto lg:max-w-none"
              >
                <div className="console-titlebar flex items-center justify-between gap-2 border-b-2 border-ink bg-ink px-5 py-3 sm:px-6">
                  <span className="font-arcade text-[9px] text-canvas">
                    {service.index} · {service.badge}
                  </span>
                  <span className="font-mono-hud text-xs text-canvas/85">
                    {service.turnaround}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-pixel text-base font-bold leading-snug text-ink sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:mt-3">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink">
                        <span className="mt-0.5 inline-flex w-5 shrink-0 justify-center">
                          <Check className="h-4 w-4 text-emerald" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto border-t border-ink/15 bg-recessed px-5 py-4 sm:px-6">
                  <p className="min-h-10 text-xs leading-relaxed text-ink-secondary">
                    Best for: {service.idealFor}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      playSelect();
                      onSelectService(service.serviceMatch);
                    }}
                    className={`pixel-btn tap-press mt-3 inline-flex h-11 w-full cursor-pointer items-center justify-between px-4 font-sans text-sm font-semibold ${
                      isFeatured
                        ? 'bg-gold text-ink hover:bg-gold-hover'
                        : 'bg-emerald text-canvas hover:bg-emerald-hover'
                    }`}
                  >
                    <span>Accept this class</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
