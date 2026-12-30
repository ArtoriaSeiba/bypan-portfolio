import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import type { QuestProject } from '../data/portfolio';
import { playBlip, playSelect } from '../utils/sfx';
import { EASE_ENTER, EASE_EXIT, screenSwapVariants } from '../utils/motion';

interface QuestModalProps {
  project: QuestProject | null;
  initialScreenIndex?: number;
  onClose: () => void;
  onBuildSimilar: (serviceMatch: string, projectTitle: string) => void;
}

export function QuestModal({
  project,
  initialScreenIndex = 0,
  onClose,
  onBuildSimilar,
}: QuestModalProps) {
  const [screenIdx, setScreenIdx] = useState(initialScreenIndex);
  const [screenDir, setScreenDir] = useState<1 | -1>(1);
  const [zoomed, setZoomed] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setScreenIdx(initialScreenIndex);
    setScreenDir(1);
    setZoomed(false);
  }, [project, initialScreenIndex]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomed) {
          setZoomed(false);
        } else {
          onClose();
        }
      } else if (project.screens.length > 1 && e.key === 'ArrowRight') {
        e.preventDefault();
        playBlip();
        setScreenDir(1);
        setScreenIdx((i) => (i + 1) % project.screens.length);
      } else if (project.screens.length > 1 && e.key === 'ArrowLeft') {
        e.preventDefault();
        playBlip();
        setScreenDir(-1);
        setScreenIdx((i) => (i - 1 + project.screens.length) % project.screens.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, zoomed, onClose]);

  const activeScreen = project?.screens[screenIdx] ?? project?.screens[0];

  const prevScreen = () => {
    if (!project) return;
    playBlip();
    setScreenDir(-1);
    setScreenIdx((i) => (i - 1 + project.screens.length) % project.screens.length);
  };

  const nextScreen = () => {
    if (!project) return;
    playBlip();
    setScreenDir(1);
    setScreenIdx((i) => (i + 1) % project.screens.length);
  };

  return (
    <AnimatePresence>
      {project && activeScreen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quest-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/60 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: EASE_ENTER } }}
            exit={{ opacity: 0, y: 10, scale: 0.975, transition: { duration: 0.14, ease: EASE_EXIT } }}
            onClick={(e) => e.stopPropagation()}
            className="pixel-panel-lg relative z-10 flex max-h-[92dvh] w-full max-w-[1440px] flex-col overflow-hidden bg-surface sm:max-h-[94dvh] sm:w-[96vw]"
          >
            {/* Header */}
            <div className="console-titlebar relative z-20 flex shrink-0 items-center justify-between gap-3 border-b-2 border-ink bg-ink px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="font-arcade text-[9px] text-gold">
                    {project.stageCode}
                  </span>
                  <span className="truncate font-mono-hud text-xs text-canvas/80">
                    {project.worldName} · {project.year}
                  </span>
                </div>
                <h2
                  id="quest-modal-title"
                  className="font-pixel mt-1 truncate text-sm font-bold text-canvas sm:text-xl"
                >
                  {project.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  playBlip();
                  onClose();
                }}
                aria-label="Close screenshot lightbox and specs"
                className="pixel-btn tap-press inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center bg-surface text-ink hover:bg-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Body: Edge-to-edge screenshot on mobile, roomy 2-column dossier on lg+ */}
            <div className="relative z-10 flex-1 overflow-y-auto overscroll-contain p-3 sm:p-6">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
                {/* LEFT (8 cols): Large Unpixelated Screenshot Gallery */}
                <div className="flex flex-col gap-3 lg:col-span-8 lg:gap-4">
                  <div className="border border-ink/20 bg-recessed p-2 sm:p-4">
                    <div className="relative overflow-hidden border border-ink/30 bg-ink">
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
                      <button
                        type="button"
                        onClick={() => {
                          playBlip();
                          setZoomed((z) => !z);
                        }}
                        className="tap-press absolute bottom-2 right-2 inline-flex h-9 cursor-pointer items-center gap-1.5 border-2 border-ink bg-gold px-2.5 font-sans text-xs font-semibold text-ink shadow-[2px_2px_0_0_#182C25] sm:bottom-3 sm:right-3 sm:px-3"
                      >
                        {zoomed ? (
                          <Minimize2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <Maximize2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        )}
                        <span>{zoomed ? 'Close zoom' : 'Full zoom'}</span>
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 sm:mt-4">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        {project.screens.map((screen, idx) => (
                          <button
                            key={screen.id}
                            type="button"
                            onClick={() => {
                              playBlip();
                              setScreenDir(idx >= screenIdx ? 1 : -1);
                              setScreenIdx(idx);
                            }}
                            className={`tap-press h-9 cursor-pointer border px-2.5 font-sans text-xs font-medium transition-colors sm:px-3 ${
                              idx === screenIdx
                                ? 'border-2 border-ink bg-emerald text-canvas'
                                : 'border-ink/20 bg-surface text-ink-secondary hover:border-ink hover:text-ink'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')} {screen.label}
                          </button>
                        ))}
                      </div>
                      {project.screens.length > 1 && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={prevScreen}
                            aria-label="Previous screenshot"
                            className="tap-press inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-ink/25 bg-surface text-ink transition-colors hover:border-ink hover:bg-canvas"
                          >
                            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                          </button>
                          <button
                            type="button"
                            onClick={nextScreen}
                            aria-label="Next screenshot"
                            className="tap-press inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-ink/25 bg-surface text-ink transition-colors hover:border-ink hover:bg-canvas"
                          >
                            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                          </button>
                        </div>
                      )}
                    </div>

                    <p className="mt-2 px-1 text-xs text-ink-secondary sm:mt-3 sm:px-0 sm:text-sm">
                      {activeScreen.caption}
                    </p>
                  </div>
                </div>

                {/* RIGHT (4 cols): Technical Specs, Overview & Deliverables */}
                <div className="flex flex-col gap-4 lg:col-span-4 lg:gap-5">
                  <div className="border-b border-ink/15 pb-3 sm:pb-4">
                    <h3 className="font-arcade text-[9px] text-emerald">Overview</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary sm:mt-2">
                      {project.summary}
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-3 gap-y-3 border-b border-ink/15 pb-3 text-xs sm:gap-4 sm:pb-4">
                    <div className="col-span-2">
                      <dt className="text-ink-muted">Category</dt>
                      <dd className="mt-1 font-medium text-ink">{project.questClass}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">Role</dt>
                      <dd className="mt-1 font-medium text-ink">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">Status</dt>
                      <dd className="mt-1 inline-flex items-center gap-2 font-mono-hud font-medium text-emerald">
                        <span className="h-2 w-2 bg-emerald" aria-hidden="true" />
                        {project.status}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">Delivered</dt>
                      <dd className="font-mono-hud mt-1 font-medium text-ink">
                        {project.year} · {project.worldName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">Track</dt>
                      <dd className="mt-1 font-medium text-ink">{project.serviceMatch}</dd>
                    </div>
                  </dl>

                  <div>
                    <h3 className="font-arcade text-[9px] text-ink">Key deliverables</h3>
                    <ul className="mt-2.5 space-y-2 sm:mt-3">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-ink"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono-hud text-xs text-ink-muted">Equipped stack</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
                      {project.stack.map((tech) => (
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
              </div>
            </div>

            {/* Footer with iOS safe-area bottom inset */}
            <div className="relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-2 border-t-2 border-ink bg-recessed px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:gap-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSelect()}
                  className="pixel-btn tap-press inline-flex h-11 min-w-0 items-center gap-1.5 bg-surface px-3 font-mono-hud text-xs font-medium text-ink hover:bg-canvas sm:gap-2 sm:px-4"
                >
                  <span className="truncate">{project.liveLabel}</span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                </a>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playBlip()}
                    aria-label="View source on GitHub"
                    className="inline-flex h-11 shrink-0 items-center gap-2 border border-ink/25 bg-surface px-3 font-sans text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-canvas sm:px-4"
                  >
                    <Github className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    <span className="hidden sm:inline">GitHub</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  playSelect();
                  onBuildSimilar(project.serviceMatch, project.shortTitle);
                }}
                className="pixel-btn tap-press inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 bg-gold px-4 font-sans text-xs font-semibold text-ink hover:bg-gold-hover sm:flex-none sm:px-5 sm:text-sm"
              >
                <span className="whitespace-nowrap">Build similar</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* 1:1 Unpixelated Zoom Viewer */}
          <AnimatePresence>
            {zoomed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setZoomed(false)}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-3 sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setZoomed(false)}
                  aria-label="Close zoomed screenshot"
                  className="pixel-btn tap-press absolute right-4 top-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center bg-gold text-ink hover:bg-gold-hover"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
                <motion.img
                  src={activeScreen.src}
                  alt={activeScreen.alt}
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.18, ease: EASE_ENTER } }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12, ease: EASE_EXIT } }}
                  className="ui-screenshot max-h-[92dvh] max-w-full border-2 border-canvas bg-ink object-contain shadow-[6px_6px_0_0_#F2B705]"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
}
