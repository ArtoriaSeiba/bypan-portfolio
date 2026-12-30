import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  ARMORY_GROUPS,
  CREDENTIALS,
  QUESTS,
  STUDIO,
  type ArmoryItem,
} from '../data/portfolio';
import { playBlip, playSelect } from '../utils/sfx';
import { EASE_ENTER, EASE_EXIT, VIEWPORT_ONCE } from '../utils/motion';

interface AboutSectionProps {
  onJumpToQuest: (questId: string) => void;
  onDiscover: (id: string) => void;
}

const SHORT_CATEGORY_LABELS: Record<string, string> = {
  'Frontend Armory': 'Frontend',
  'Backend & CMS': 'Backend',
  'Interactive & Special': 'Special',
  'Deploy & Craft': 'Deploy',
};

export function AboutSection({ onJumpToQuest, onDiscover }: AboutSectionProps) {
  const defaultItem = ARMORY_GROUPS[0].items[0];
  const [selectedTool, setSelectedTool] = useState<ArmoryItem>(defaultItem);
  const [mobileGroupIdx, setMobileGroupIdx] = useState(0);

  const matchingQuests = QUESTS.filter((q) => selectedTool.questIds.includes(q.id));
  const activeMobileGroup = ARMORY_GROUPS[mobileGroupIdx] ?? ARMORY_GROUPS[0];

  const inspectTool = (item: ArmoryItem) => {
    playBlip();
    setSelectedTool(item);
    onDiscover(`armory-${item.name}`);
  };

  return (
    <section
      id="armory"
      aria-labelledby="about-heading"
      className="border-b-2 border-ink bg-canvas py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* LEFT: Studio Profile */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.32, ease: EASE_ENTER }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="inline-flex items-center gap-2 font-arcade text-[9px] text-emerald">
                <span className="h-2 w-2 shrink-0 bg-emerald" aria-hidden="true" />
                <span>The Studio &amp; Armory</span>
              </p>
              <h2
                id="about-heading"
                className="font-pixel mt-2 text-[clamp(1.65rem,5vw,2.65rem)] font-bold leading-[1.1] text-ink sm:mt-3"
              >
                Behind bypan.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:mt-4 sm:text-base">
                I’m {STUDIO.founder}, an independent web &amp; product developer based in Penang, Malaysia. I run bypan. as a focused solo studio, helping founders and SMEs turn rough ideas into fast, maintainable websites and web apps.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:mt-3">
                My background combines frontend craft, relational backends, OWASP-minded security, and clear plain-language communication, plus performing live music, which sparked GigSpot’s Stage View and WebAR rehearsal tools.
              </p>
            </div>

            {/* Crisp 2x2 Studio Credential Cards */}
            <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-8">
              {CREDENTIALS.map((cred, idx) => (
                <div
                  key={cred.label}
                  className="flex min-w-0 flex-col justify-between gap-2 border-2 border-ink bg-surface p-4 shadow-[3px_3px_0_0_#182C25]"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center border border-ink bg-emerald font-mono-hud text-[10px] font-semibold text-canvas">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <dt className="truncate font-arcade text-[8px] text-emerald">
                      {cred.label}
                    </dt>
                  </div>
                  <div>
                    <dd className="text-sm font-semibold leading-snug text-ink">
                      {cred.value}
                    </dd>
                    <dd className="mt-1 text-xs leading-relaxed text-ink-secondary">
                      {cred.meta}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* RIGHT: Interactive Armory */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.32, delay: 0.07, ease: EASE_ENTER }}
            className="flex flex-col lg:col-span-7"
          >
            <div className="pixel-panel-lg flex h-full flex-col gap-5 p-5 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3 sm:pb-4">
                  <h3 className="font-pixel text-lg font-bold text-ink sm:text-xl">
                    Interactive Armory
                  </h3>
                  <span className="font-mono-hud text-xs text-ink-muted">
                    Tap any tool to trace quests
                  </span>
                </div>

                {/* Active Tool Inspector Panel */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedTool.name}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0, transition: { duration: 0.16, ease: EASE_ENTER } }}
                    exit={{ opacity: 0, x: -8, transition: { duration: 0.1, ease: EASE_EXIT } }}
                    className="mt-4 border border-ink/20 bg-recessed p-4 sm:mt-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-pixel text-base font-bold text-ink">
                          {selectedTool.name}
                        </span>
                        <span className="font-mono-hud text-xs text-ink-secondary">
                          {selectedTool.role}
                        </span>
                      </div>
                      <span className="shrink-0 whitespace-nowrap pt-0.5 font-mono-hud text-xs font-medium text-emerald">
                        {matchingQuests.length} {matchingQuests.length === 1 ? 'quest' : 'quests'}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {selectedTool.note}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4">
                      {matchingQuests.map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => {
                            playSelect();
                            onJumpToQuest(q.id);
                          }}
                          className="tap-press inline-flex h-9 cursor-pointer items-center gap-2 border-2 border-ink bg-surface px-3 font-sans text-xs font-semibold text-ink transition-colors hover:bg-emerald hover:text-canvas"
                        >
                          <span>
                            {q.shortCode}: {q.shortTitle}
                          </span>
                          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mobile Category Tabs (< sm) to avoid wall of 17 chips */}
              <div className="sm:hidden">
                <div role="tablist" aria-label="Armory categories" className="grid grid-cols-4 gap-1.5">
                  {ARMORY_GROUPS.map((group, idx) => {
                    const active = idx === mobileGroupIdx;
                    return (
                      <button
                        key={group.category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          playBlip();
                          setMobileGroupIdx(idx);
                          setSelectedTool(group.items[0]);
                        }}
                        className={`tap-press min-h-9 cursor-pointer border px-1 font-sans text-xs font-medium ${
                          active
                            ? 'border-2 border-ink bg-emerald text-canvas'
                            : 'border-ink/20 bg-surface text-ink-secondary'
                        }`}
                      >
                        {SHORT_CATEGORY_LABELS[group.category] ?? group.category}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeMobileGroup.items.map((item) => {
                    const isSelected = selectedTool.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => inspectTool(item)}
                        aria-pressed={isSelected}
                        className={`tap-press h-10 cursor-pointer border px-3 font-mono-hud text-xs font-medium transition-colors ${
                          isSelected
                            ? 'border-2 border-ink bg-emerald text-canvas'
                            : 'border-ink/20 bg-surface text-ink'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop / Tablet 2x2 Tech Badge Grid (sm+) */}
              <div className="hidden flex-1 gap-4 sm:grid sm:grid-cols-2">
                {ARMORY_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="flex flex-col border border-ink/15 bg-canvas/50 p-4"
                  >
                    <p className="inline-flex items-center gap-2 font-arcade text-[9px] text-ink">
                      <span
                        className="h-2 w-2 bg-emerald"
                        aria-hidden="true"
                      />
                      <span>{group.category}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => {
                        const isSelected = selectedTool.name === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => inspectTool(item)}
                            onMouseEnter={() => {
                              if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                                setSelectedTool(item);
                              }
                            }}
                            aria-pressed={isSelected}
                            className={`h-9 cursor-pointer border px-3 font-mono-hud text-xs font-medium transition-colors ${
                              isSelected
                                ? 'border-2 border-ink bg-emerald text-canvas'
                                : 'border-ink/20 bg-surface text-ink hover:border-ink hover:bg-recessed'
                            }`}
                          >
                            {item.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
