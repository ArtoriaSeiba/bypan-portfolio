import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { QUESTS, STUDIO } from '../data/portfolio';
import { PixelMascot } from './PixelMascot';
import { playBlip, playSelect } from '../utils/sfx';
import { EASE_ENTER } from '../utils/motion';

interface HeroProps {
  onStartQuest: () => void;
  onExploreQuests: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Hero({
  onStartQuest,
  onExploreQuests,
  onCopyEmail,
  emailCopied,
}: HeroProps) {
  const waHref = `https://wa.me/${STUDIO.phoneDigits}?text=${encodeURIComponent(
    'Hi Irfan, I saw your portfolio on bypan.my and would like to discuss a freelance project.'
  )}`;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pixel-grid-bg border-b-2 border-ink"
    >
      <div className="mx-auto grid max-w-[1560px] grid-cols-1 items-stretch gap-6 px-4 pb-8 pt-5 sm:px-6 sm:pb-12 sm:pt-6 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-10 xl:gap-12 xl:px-12">
        {/* LEFT: Clear Direct Pitch + Primary Actions (non-uniform wave entrance) */}
        <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: EASE_ENTER }}
          >
            <p className="inline-flex max-w-full items-center gap-2 whitespace-nowrap font-arcade text-[8px] leading-relaxed text-emerald sm:text-[9px]">
              <span className="h-2 w-2 shrink-0 bg-emerald" aria-hidden="true" />
              <span>
                Chapter 01 · Available for freelance
                <span className="hidden sm:inline"> projects</span>
              </span>
            </p>

            <h1
              id="hero-heading"
              className="font-pixel mt-3 text-[clamp(1.75rem,4.7vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-ink [text-wrap:balance]"
            >
              Websites &amp; apps built for founders who{' '}
              <span className="text-emerald">ship fast</span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:mt-4 sm:text-base lg:max-w-2xl xl:max-w-[44rem]">
              I’m Irfan Niesa, the independent developer behind{' '}
              <span className="font-semibold text-ink">bypan.</span> in Penang, Malaysia.
              I design and engineer fast websites, custom web apps, and WordPress builds
              directly with founders and SMEs: clear scope, honest timelines, zero agency overhead.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.085, ease: EASE_ENTER }}
            className="space-y-5"
          >
            {/* Direct Primary & Secondary Actions */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => {
                  playSelect();
                  onStartQuest();
                }}
                className="pixel-btn tap-press inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 bg-gold px-6 font-sans text-sm font-semibold text-ink hover:bg-gold-hover sm:w-auto"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playBlip();
                  onExploreQuests();
                }}
                className="pixel-btn tap-press inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 bg-surface px-6 font-sans text-sm font-medium text-ink hover:bg-recessed sm:w-auto"
              >
                <span>Explore the 4 quests</span>
              </button>
            </div>

            {/* Quiet 3-Metric Credibility Strip (desktop balance + fast mobile scan) */}
            <dl className="grid grid-cols-3 gap-3 border-y border-ink/15 py-4 text-left">
              <div className="min-w-0">
                <dt className="font-mono-hud text-xs text-ink-muted">Live builds</dt>
                <dd className="font-pixel mt-1 text-base font-bold text-ink sm:text-lg">04</dd>
              </div>
              <div className="min-w-0 border-l border-ink/15 pl-3">
                <dt className="font-mono-hud text-xs text-ink-muted">Reply time</dt>
                <dd className="font-pixel mt-1 text-base font-bold text-ink sm:text-lg">&lt;24h</dd>
              </div>
              <div className="min-w-0 border-l border-ink/15 pl-3">
                <dt className="font-mono-hud text-xs text-ink-muted">Workflow</dt>
                <dd className="font-pixel mt-1 text-base font-bold text-ink sm:text-lg">Solo</dd>
              </div>
            </dl>

            {/* Direct Contact Line */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-secondary">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip()}
                className="inline-flex min-h-10 items-center gap-2 font-medium text-ink underline decoration-1 decoration-emerald underline-offset-4 transition-colors hover:text-emerald"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                <span>WhatsApp directly</span>
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-10 min-w-0 cursor-pointer items-center gap-2 font-medium text-ink underline decoration-1 decoration-ink/30 underline-offset-4 transition-colors hover:text-emerald hover:decoration-emerald"
              >
                {emailCopied ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                )}
                <span className="[overflow-wrap:anywhere]">{emailCopied ? 'Email copied' : STUDIO.email}</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: Compact Studio Profile Card with Unframed PC Warrior */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.988 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.36, delay: 0.145, ease: EASE_ENTER }}
          className="flex flex-col lg:col-span-5"
        >
          <div className="pixel-panel-lg flex h-full flex-col overflow-hidden">
            <div className="console-titlebar flex items-center justify-between gap-2 border-b-2 border-ink bg-ink px-4 py-2">
              <span className="font-arcade text-[9px] text-canvas">
                PLAYER 01 · BYPAN
              </span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1" aria-label="Full HP">
                  {[0, 1, 2].map((i) => (
                    <svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 7 6"
                      width="10"
                      height="9"
                      shapeRendering="crispEdges"
                      aria-hidden="true"
                    >
                      <rect x="1" y="0" width="2" height="1" fill="#E0434B" />
                      <rect x="4" y="0" width="2" height="1" fill="#E0434B" />
                      <rect x="0" y="1" width="7" height="2" fill="#E0434B" />
                      <rect x="1" y="3" width="5" height="1" fill="#E0434B" />
                      <rect x="2" y="4" width="3" height="1" fill="#E0434B" />
                      <rect x="3" y="5" width="1" height="1" fill="#E0434B" />
                    </svg>
                  ))}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-hud text-xs text-canvas/90">
                  <span className="h-2 w-2 bg-aqua" aria-hidden="true" />
                  Online
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
              {/* Unframed PC Warrior character + identity */}
              <div className="flex items-center gap-4">
                <PixelMascot
                  variant="full"
                  className="h-16 w-16 shrink-0 sm:h-20 sm:w-20"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-arcade text-[8px] text-emerald">Builder</p>
                  <p className="font-pixel mt-1 text-lg font-bold leading-tight text-ink sm:text-xl">
                    {STUDIO.shortName}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary sm:text-sm">
                    Solo Web Studio · {STUDIO.location}
                  </p>
                  <p className="mt-1 font-mono-hud text-xs text-ink-muted">
                    EN · BM · Direct founder-to-dev
                  </p>
                </div>
              </div>

              {/* Studio Telemetry Rows (keeps PLAYER 01 balanced & dense on desktop) */}
              <dl className="divide-y divide-ink/12 border-y border-ink/15 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-ink-muted">Availability</dt>
                  <dd className="inline-flex items-center gap-2 font-medium text-ink">
                    <span className="h-2 w-2 bg-emerald" aria-hidden="true" />
                    Open for new projects
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-ink-muted">Focus</dt>
                  <dd className="font-medium text-ink">Web apps &amp; WordPress</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-ink-muted">Response window</dt>
                  <dd className="font-mono-hud font-medium text-ink">&lt;24h (WhatsApp &amp; Email)</dd>
                </div>
              </dl>

              {/* Core Loadout chips (paired with telemetry above so card fills evenly) */}
              <div>
                <p className="font-arcade text-[8px] text-ink-secondary">Core loadout</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['Custom Web Apps', 'WordPress & CMS', 'Interactive UI'].map((skill) => (
                    <span
                      key={skill}
                      className="border border-ink/20 bg-recessed px-3 py-1 font-sans text-xs font-medium text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Equal 2x2 Quick Launch Grid */}
              <div className="border-t border-ink/15 pt-4">
                <p className="font-arcade text-[8px] text-emerald">
                  Quick launch live sites
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {QUESTS.map((q, idx) => {
                    const isGold = idx === 1 || idx === 2;
                    return (
                      <a
                        key={q.id}
                        href={q.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playBlip()}
                        className={`pixel-btn tap-press inline-flex min-h-11 min-w-0 items-center justify-between gap-2 bg-surface px-2.5 py-2 font-sans text-xs font-semibold text-ink ${
                          isGold ? 'hover:bg-gold-soft' : 'hover:bg-recessed'
                        }`}
                      >
                        <span className="inline-flex min-w-0 items-center gap-2">
                          <span
                            className={`shrink-0 border border-ink px-1.5 py-0.5 font-mono-hud text-[11px] font-semibold leading-none ${
                              isGold
                                ? 'bg-gold text-ink'
                                : 'bg-emerald text-canvas'
                            }`}
                          >
                            {q.shortCode}
                          </span>
                          <span className="truncate">{q.shortTitle}</span>
                        </span>
                        <ExternalLink className="h-4 w-4 shrink-0 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
