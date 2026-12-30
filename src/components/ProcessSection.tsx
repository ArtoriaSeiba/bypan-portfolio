import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageSquare, PackageCheck } from 'lucide-react';
import { PLAYBOOK_STEPS } from '../data/portfolio';
import { playBlip } from '../utils/sfx';
import {
  EASE_ENTER,
  SPRING_SNAP,
  VIEWPORT_ONCE,
  directionalSlideVariants,
} from '../utils/motion';

export function ProcessSection() {
  const [activeId, setActiveId] = useState(PLAYBOOK_STEPS[0].id);
  const [direction, setDirection] = useState<1 | -1>(1);
  const currentIdx = Math.max(0, PLAYBOOK_STEPS.findIndex((p) => p.id === activeId));
  const current = PLAYBOOK_STEPS[currentIdx] ?? PLAYBOOK_STEPS[0];

  return (
    <section
      id="playbook"
      aria-labelledby="playbook-heading"
      className="border-b-2 border-ink bg-recessed py-12 sm:py-16 lg:py-20"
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
              <span>Chapter 03 · The Playbook</span>
            </p>
            <h2
              id="playbook-heading"
              className="font-pixel mt-2 text-[clamp(1.65rem,5vw,2.65rem)] font-bold leading-[1.1] text-ink sm:mt-3"
            >
              Three clear steps to launch
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary md:col-span-5 md:text-base">
            A calm, repeatable workflow so you always know what is being built and when your site ships.
          </p>
        </motion.div>

        {/* Compact 3-Col Segmented Bar on Mobile, Connected Cards on md+ */}
        <div
          role="tablist"
          aria-label="Client playbook steps"
          className="relative mt-6 sm:mt-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-16 right-16 top-1/2 hidden h-0 -translate-y-1/2 border-t-2 border-dashed border-ink/25 md:block"
          />

          <div className="relative z-10 grid grid-cols-3 gap-2 md:gap-4">
            {PLAYBOOK_STEPS.map((step, idx) => {
              const selected = step.id === current.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    playBlip();
                    setDirection(idx >= currentIdx ? 1 : -1);
                    setActiveId(step.id);
                  }}
                  className={`tap-press relative flex min-h-14 cursor-pointer flex-col items-center justify-center px-2 py-2.5 text-center transition-colors md:min-h-20 md:flex-row md:items-center md:justify-between md:gap-4 md:px-6 md:py-4 md:text-left ${
                    selected
                      ? 'text-canvas'
                      : 'border border-ink/25 bg-surface text-ink hover:border-ink hover:bg-canvas'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="playbook-step-active"
                      transition={SPRING_SNAP}
                      className="console-titlebar pointer-events-none absolute inset-0 border-2 border-ink bg-emerald shadow-[3px_3px_0_0_#182C25] md:shadow-[4px_4px_0_0_#182C25]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative z-10 min-w-0">
                    <span className={`font-arcade text-[9px] ${selected ? 'text-canvas/90' : 'text-emerald'}`}>
                      <span className="md:hidden">{step.index}</span>
                      <span className="hidden md:inline">
                        {selected && (
                          <span className="mr-1 inline-block text-gold" aria-hidden="true">
                            ▶
                          </span>
                        )}
                        Step {step.index} · {step.duration}
                      </span>
                    </span>
                    <div className={`font-pixel mt-1 text-xs font-bold md:mt-2 md:text-lg ${selected ? 'text-canvas' : 'text-ink'}`}>
                      {step.title}
                    </div>
                  </div>
                  <span
                    className={`relative z-10 hidden h-2.5 w-2.5 shrink-0 md:inline-block ${
                      selected ? 'bg-gold' : 'bg-ink/25'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detail Strip */}
        <div className="mt-4 sm:mt-6">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={current.id}
              custom={direction}
              role="tabpanel"
              variants={directionalSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="pixel-panel-lg grid grid-cols-1 gap-5 p-5 sm:gap-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-arcade text-[9px] text-emerald">
                    Step {current.index}
                  </span>
                  <span className="border border-ink/20 bg-recessed px-3 py-0.5 font-mono-hud text-xs text-ink">
                    {current.duration}
                  </span>
                </div>
                <h3 className="font-pixel mt-2.5 text-xl font-bold text-ink sm:mt-3 sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:mt-3 sm:text-base">
                  {current.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 border-t border-ink/15 pt-5 sm:grid-cols-2 sm:gap-6 sm:pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="flex items-center gap-2 font-arcade text-[9px] text-emerald">
                    <PackageCheck className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    <span>Deliverables</span>
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-ink">
                    {current.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 bg-emerald" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="flex items-center gap-2 font-arcade text-[9px] text-emerald">
                    <MessageSquare className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    <span>Communication</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {current.communication}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
