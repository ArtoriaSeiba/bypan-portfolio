import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Maximize2,
} from 'lucide-react';
import { QUESTS, type QuestProject } from '../data/portfolio';
import { playBlip, playSelect } from '../utils/sfx';
import {
  EASE_ENTER,
  SPRING_SNAP,
  VIEWPORT_ONCE,
  directionalSlideVariants,
  screenSwapVariants,
} from '../utils/motion';

interface QuestShowcaseProps {
  activeIdx: number;
  onSelectStage: (idx: number) => void;
  onOpenDossier: (project: QuestProject, initialScreenIndex?: number) => void;
  onStartSimilar: (serviceMatch: string, projectTitle: string) => void;
  onDiscover: (id: string) => void;
}

export function QuestShowcase({
  activeIdx,
  onSelectStage,
  onOpenDossier,
  onStartSimilar,
  onDiscover,
}: QuestShowcaseProps) {
  const [screenIdx, setScreenIdx] = useState(0);
  const [screenDir, setScreenDir] = useState<1 | -1>(1);
  const [direction, setDirection] = useState<1 | -1>(1);

  const activeQuest = QUESTS[activeIdx] ?? QUESTS[0];
  const activeScreen = activeQuest.screens[screenIdx] ?? activeQuest.screens[0];

  useEffect(() => {
    setScreenIdx(0);
    setScreenDir(1);
  }, [activeIdx]);

  const goPrev = () => {
    playSelect();
    setDirection(-1);
    const next = (activeIdx - 1 + QUESTS.length) % QUESTS.length;
    onSelectStage(next);
    onDiscover(`stage-${QUESTS[next].id}`);
  };

  const goNext = () => {
    playSelect();
    setDirection(1);
    const next = (activeIdx + 1) % QUESTS.length;
    onSelectStage(next);
    onDiscover(`stage-${QUESTS[next].id}`);
  };

  const selectStage = (idx: number) => {
    playSelect();
    setDirection(idx >= activeIdx ? 1 : -1);
    onSelectStage(idx);
    onDiscover(`stage-${QUESTS[idx].id}`);
  };

  const onMapKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      id="quests"
      aria-labelledby="quests-heading"
      className="border-b-2 border-ink bg-recessed py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* 12-Column Editorial Split Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.32, ease: EASE_ENTER }}
          className="grid grid-cols-1 items-end gap-3 border-b-2 border-ink pb-6 sm:gap-4 sm:pb-8 md:grid-cols-12"
        >
          <div className="md:col-span-7">
            <p className="inline-flex items-center gap-2 font-arcade text-[9px] text-emerald">
              <span className="h-2 w-2 shrink-0 bg-emerald" aria-hidden="true" />
              <span>Chapter 02 · The 4 Quests</span>
            </p>
            <h2
              id="quests-heading"
              className="font-pixel mt-2 text-[clamp(1.65rem,5vw,2.65rem)] font-bold leading-[1.1] text-ink sm:mt-3"
            >
              Select a cleared quest
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary md:col-span-5 md:text-base">
            Four shipped builds with real challenges, engineering craft, outcomes, and sharp live UI screenshots.
          </p>
        </motion.div>

        {/* Stage Control Bar (hidden on mobile where all 4 Q1-Q4 buttons sit directly below) */}
        <div className="hidden sm:mt-6 sm:flex sm:items-center sm:justify-between sm:gap-3">
          <p className="font-arcade text-[9px] text-emerald">
            {activeQuest.stageCode} · {activeQuest.shortTitle}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous quest stage"
              className="tap-press inline-flex h-10 cursor-pointer items-center gap-1 border-2 border-ink bg-surface px-3 font-sans text-sm font-medium text-ink transition-colors hover:bg-canvas sm:gap-2 sm:px-4"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <span className="hidden h-10 items-center border border-ink/25 bg-surface px-4 font-mono-hud text-xs font-medium text-ink sm:inline-flex">
              {activeIdx + 1} / {QUESTS.length}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next quest stage"
              className="tap-press inline-flex h-10 cursor-pointer items-center gap-1 border-2 border-ink bg-surface px-3 font-sans text-sm font-medium text-ink transition-colors hover:bg-canvas sm:gap-2 sm:px-4"
            >
              <span className="hidden sm:inline">Next</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Compact 4-Col Segmented Bar on Mobile, Full Progression Track on md+ */}
        <div
          role="tablist"
          aria-label="Quest level select"
          onKeyDown={onMapKeyDown}
          className="relative mt-5 sm:mt-4"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-1/2 hidden h-0 -translate-y-1/2 border-t-2 border-dashed border-ink/25 md:block"
          />

          <div className="relative z-10 grid grid-cols-4 gap-2 md:gap-4">
            {QUESTS.map((quest, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={quest.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectStage(idx)}
                  className={`tap-press relative flex min-h-12 min-w-0 cursor-pointer flex-col items-center justify-center p-2 text-center transition-colors md:min-h-20 md:items-start md:justify-between md:p-4 md:text-left ${
                    selected
                      ? 'text-canvas'
                      : 'border border-ink/25 bg-surface text-ink hover:border-ink hover:bg-canvas'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="quest-stage-active"
                      transition={SPRING_SNAP}
                      className="console-titlebar pointer-events-none absolute inset-0 border-2 border-ink bg-emerald shadow-[3px_3px_0_0_#182C25] md:shadow-[4px_4px_0_0_#182C25]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative z-10 flex w-full items-center justify-center gap-2 md:justify-between">
                    <span className={`font-arcade text-[9px] ${selected ? 'text-canvas' : 'text-emerald'}`}>
                      <span className="md:hidden">{quest.shortCode}</span>
                      <span className="hidden md:inline">
                        {selected && (
                          <span className="mr-1 inline-block text-gold" aria-hidden="true">
                            ▶
                          </span>
                        )}
                        {quest.stageCode}
                      </span>
                    </span>
                    <span
                      className={`hidden h-2 w-2 shrink-0 md:inline-block ${
                        selected ? 'bg-gold' : 'bg-ink/25'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className={`font-pixel relative z-10 mt-1 hidden w-full truncate text-sm font-bold leading-snug md:mt-2 md:block ${selected ? 'text-canvas' : 'text-ink'}`}>
                    {quest.shortTitle}
                  </p>
                  <p className={`relative z-10 mt-0.5 w-full font-sans text-[11px] font-medium md:hidden ${selected ? 'text-canvas/90' : 'text-ink-secondary'}`}>
                    {quest.id === 'dennburger'
                      ? 'Burger'
                      : quest.id === 'sprout-land'
                        ? 'Sprout'
                        : quest.id === 'gigspot'
                          ? 'GigSpot'
                          : 'Pestify'}
                  </p>
                  <p className={`relative z-10 hidden font-mono-hud text-xs md:block ${selected ? 'text-canvas/85' : 'text-ink-muted'}`}>
                    {quest.worldName}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage: 8-Bit Window + Tight 3-Beat Story Card */}
        <div id="quest-viewport" className="mt-5 scroll-mt-32 sm:mt-8">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={activeQuest.id}
              custom={direction}
              role="tabpanel"
              variants={directionalSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-8"
            >
              {/* LEFT (7 cols): Big Sharp Unpixelated Screenshot Frame */}
              <div className="flex flex-col lg:col-span-7">
                <div className="pixel-panel-lg flex h-full flex-col overflow-hidden">
                  <div className="console-titlebar flex items-center justify-between gap-2 border-b-2 border-ink bg-ink px-3 py-2.5 sm:px-4 sm:py-3">
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                      <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 bg-heart" />
                        <span className="h-2 w-2 bg-gold" />
                        <span className="h-2 w-2 bg-aqua" />
                      </span>
                      <span className="truncate font-arcade text-[9px] text-canvas sm:text-[10px]">
                        {activeQuest.stageCode} · {activeQuest.shortTitle}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <a
                        href={activeQuest.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playBlip()}
                        className="inline-flex h-8 items-center gap-1.5 border border-canvas/30 bg-surface/10 px-2.5 font-mono-hud text-xs font-medium text-canvas transition-colors hover:border-gold hover:bg-gold hover:text-ink sm:px-3"
                      >
                        <span className="h-2 w-2 bg-aqua" aria-hidden="true" />
                        <span>Live</span>
                        <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          playSelect();
                          onOpenDossier(activeQuest, screenIdx);
                        }}
                        aria-label={`Inspect ${activeQuest.shortTitle} screenshots and technical specs`}
                        className="hidden h-8 w-8 cursor-pointer items-center justify-center border border-canvas/30 bg-surface/10 text-canvas transition-colors hover:border-gold hover:bg-gold hover:text-ink sm:inline-flex"
                      >
                        <Maximize2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 bg-recessed p-2 sm:gap-4 sm:p-4">
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          playSelect();
                          onOpenDossier(activeQuest, screenIdx);
                        }}
                        className="group relative block w-full cursor-pointer overflow-hidden border border-ink/30 bg-ink text-left"
                        aria-label={`Inspect ${activeScreen.label} in full-screen gallery and specs`}
                      >
                        <AnimatePresence mode="wait" custom={screenDir} initial={false}>
                          <motion.img
                            key={activeScreen.src}
                            src={activeScreen.src}
                            alt={activeScreen.alt}
                            custom={screenDir}
                            variants={screenSwapVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="ui-screenshot aspect-[16/10] w-full object-cover object-top"
                          />
                        </AnimatePresence>
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 border-2 border-ink bg-gold px-2.5 py-1 font-sans text-xs font-semibold text-ink shadow-[2px_2px_0_0_#182C25] sm:bottom-3 sm:right-3 sm:px-3 sm:py-1.5">
                          <Maximize2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                          <span>Inspect &amp; zoom</span>
                        </span>
                      </button>

                      {/* Screenshot Switcher Bar */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 sm:mt-4">
                        <div
                          role="tablist"
                          aria-label={`${activeQuest.shortTitle} screenshots`}
                          className="flex flex-wrap gap-1.5 sm:gap-2"
                        >
                          {activeQuest.screens.map((screen, idx) => {
                            const current = idx === screenIdx;
                            return (
                              <button
                                key={screen.id}
                                type="button"
                                role="tab"
                                aria-selected={current}
                                onClick={() => {
                                  playBlip();
                                  setScreenDir(idx >= screenIdx ? 1 : -1);
                                  setScreenIdx(idx);
                                }}
                                className={`tap-press min-h-9 cursor-pointer border px-2.5 font-sans text-xs font-medium transition-colors sm:px-3 ${
                                  current
                                    ? 'border-2 border-ink bg-emerald text-canvas'
                                    : 'border-ink/20 bg-surface text-ink-secondary hover:border-ink hover:text-ink'
                                }`}
                              >
                                {String(idx + 1).padStart(2, '0')} {screen.label}
                              </button>
                            );
                          })}
                        </div>
                        <span className="hidden font-mono-hud text-xs text-ink-muted sm:inline">
                          Sharp UI · Unpixelated
                        </span>
                      </div>

                      <p className="mt-2 px-1 text-xs leading-relaxed text-ink-secondary sm:mt-3 sm:px-0 sm:text-sm">
                        {activeScreen.caption}
                      </p>
                    </div>

                    {/* Key Highlights Footer Strip (desktop only to prevent endless mobile scroll) */}
                    <div className="hidden border-t border-ink/15 pt-4 lg:block">
                      <p className="font-arcade text-[8px] text-emerald">Key highlights</p>
                      <ul className="mt-3 grid grid-cols-2 gap-2">
                        {activeQuest.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 border border-ink/15 bg-surface px-3 py-2 text-xs leading-snug text-ink"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-emerald"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT (5 cols): Tight 3-Beat Client Story */}
              <div className="flex flex-col lg:col-span-5">
                <div className="pixel-panel-lg flex h-full flex-col gap-4 p-4 sm:gap-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono-hud text-ink-secondary">
                        {activeQuest.questClass}
                      </span>
                      <span className="inline-flex items-center gap-2 font-mono-hud font-medium text-emerald">
                        <span className="h-2 w-2 bg-emerald" aria-hidden="true" />
                        {activeQuest.status}
                      </span>
                    </div>

                    <h3 className="font-pixel mt-2.5 text-lg font-bold leading-snug text-ink sm:mt-3 sm:text-2xl">
                      {activeQuest.title}
                    </h3>

                    {/* 3-Beat Client Story */}
                    <ol className="mt-4 divide-y divide-ink/12 border-y border-ink/20 sm:mt-5">
                      <li className="py-3 sm:py-4">
                        <p className="font-arcade text-[9px] text-emerald">
                          01 · Challenge
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary sm:mt-2">
                          {activeQuest.challenge}
                        </p>
                      </li>
                      <li className="py-3 sm:py-4">
                        <p className="font-arcade text-[9px] text-emerald">
                          02 · Craft &amp; solution
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary sm:mt-2">
                          {activeQuest.craft}
                        </p>
                      </li>
                      <li className="-mx-4 bg-recessed/70 px-4 py-3 sm:py-4">
                        <p className="font-arcade text-[9px] text-emerald">
                          03 · Live result
                        </p>
                        <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink sm:mt-2">
                          {activeQuest.outcome}
                        </p>
                      </li>
                    </ol>

                    {/* Quest Specs */}
                    <dl className="mt-4 grid grid-cols-2 gap-3 border-b border-ink/15 pb-3 text-xs sm:gap-4 sm:pb-4">
                      <div>
                        <dt className="text-ink-muted">Role</dt>
                        <dd className="mt-1 font-medium text-ink">{activeQuest.role}</dd>
                      </div>
                      <div>
                        <dt className="text-ink-muted">Delivered</dt>
                        <dd className="font-mono-hud mt-1 font-medium text-ink">
                          {activeQuest.year} · {activeQuest.worldName}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-3 sm:mt-4">
                      <p className="font-mono-hud text-xs text-ink-muted">
                        Equipped stack
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
                        {activeQuest.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-ink/20 bg-recessed px-2 py-1 font-mono-hud text-xs text-ink"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Primary Conversion CTAs */}
                  <div className="mt-auto flex flex-col gap-2.5 border-t border-ink/15 pt-4 sm:gap-3 sm:pt-5">
                    <a
                      href={activeQuest.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSelect()}
                      className="pixel-btn tap-press inline-flex min-h-12 w-full items-center justify-center gap-2 bg-gold px-4 font-sans text-sm font-semibold text-ink hover:bg-gold-hover"
                    >
                      <span className="truncate">Launch {activeQuest.shortTitle}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        playSelect();
                        onStartSimilar(activeQuest.serviceMatch, activeQuest.shortTitle);
                      }}
                      className="pixel-btn tap-press inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 bg-emerald px-4 font-sans text-sm font-semibold text-canvas hover:bg-emerald-hover"
                    >
                      <span>Build similar</span>
                      <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </button>

                    {activeQuest.repoUrl && (
                      <a
                        href={activeQuest.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playBlip()}
                        className="inline-flex h-8 items-center justify-center gap-2 font-mono-hud text-xs text-ink-secondary transition-colors hover:text-emerald"
                      >
                        <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        <span>View source on GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
