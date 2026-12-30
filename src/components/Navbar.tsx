import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { STUDIO } from '../data/portfolio';
import { playBlip, playSelect } from '../utils/sfx';
import { EASE_ENTER, EASE_EXIT, SPRING_SNAP } from '../utils/motion';

const NAV_LINKS = [
  { href: '#quests', id: 'quests', label: 'Quests' },
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#playbook', id: 'playbook', label: 'Playbook' },
  { href: '#armory', id: 'armory', label: 'Armory' },
];

export function formatPenangTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: STUDIO.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

interface NavbarProps {
  activeSection: string;
  xpPercent: number;
  sfxOn: boolean;
  onToggleSfx: () => void;
  onStartQuest: () => void;
}

export function Navbar({
  activeSection,
  xpPercent,
  sfxOn,
  onToggleSfx,
  onStartQuest,
}: NavbarProps) {
  const [time, setTime] = useState<string>(() => formatPenangTime());
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const isMax = xpPercent >= 100;
  const level = isMax
    ? 'MAX'
    : xpPercent >= 75
      ? 'LV.4'
      : xpPercent >= 50
        ? 'LV.3'
        : xpPercent >= 25
          ? 'LV.2'
          : 'LV.1';

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatPenangTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-canvas/95 pt-[env(safe-area-inset-top)] backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1560px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="#top"
            onClick={() => playBlip()}
            className="console-titlebar inline-flex shrink-0 items-center gap-2 border-2 border-ink bg-emerald px-3 py-1 shadow-[2px_2px_0_0_#182C25]"
            aria-label="bypan home"
          >
            <BrandMark size={20} />
            <span className="font-pixel text-base font-bold leading-none text-canvas">
              bypan.
            </span>
          </a>

          <motion.div
            key={level}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={SPRING_SNAP}
            aria-label={`Level ${level}, ${xpPercent} percent XP`}
            className={`inline-flex h-8 shrink-0 items-center overflow-hidden border-2 border-ink font-mono-hud text-[11px] font-semibold leading-none ${
              isMax
                ? 'bg-gold text-ink shadow-[2px_2px_0_0_#182C25]'
                : 'bg-surface text-ink'
            }`}
          >
            <span
              className={`hidden h-full items-center px-1.5 font-arcade text-[8px] leading-none sm:inline-flex ${
                isMax
                  ? 'border-r-2 border-ink bg-ink text-gold'
                  : 'border-r-2 border-ink bg-emerald text-canvas'
              }`}
            >
              {level}
            </span>
            <span className="px-2">
              {xpPercent}%<span className="hidden min-[380px]:inline"> XP</span>
            </span>
          </motion.div>
        </div>

        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const isHovered = hoveredNav === link.id && !isActive;
            return (
              <motion.a
                key={link.id}
                href={link.href}
                onMouseEnter={() => setHoveredNav(link.id)}
                onFocus={() => setHoveredNav(link.id)}
                onBlur={() => setHoveredNav(null)}
                onClick={() => playBlip()}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAP}
                className={`relative inline-flex h-9 items-center border-2 border-transparent px-4 font-sans text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-canvas'
                    : isHovered
                      ? 'text-ink'
                      : 'text-ink-secondary'
                }`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={SPRING_SNAP}
                    className="pointer-events-none absolute -inset-[2px] border-2 border-ink bg-gold-soft shadow-[2px_2px_0_0_#182C25]"
                    aria-hidden="true"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={SPRING_SNAP}
                    className="console-titlebar pointer-events-none absolute -inset-[2px] border-2 border-ink bg-emerald shadow-[2px_2px_0_0_#182C25]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center">
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.span
                        key="nav-cursor"
                        initial={{ opacity: 0, x: -4, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -4, scale: 0.8 }}
                        transition={SPRING_SNAP}
                        className="mr-1.5 inline-block text-[10px] leading-none text-gold"
                        aria-hidden="true"
                      >
                        ▶
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {link.label}
                </span>
              </motion.a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="hidden items-center gap-2 text-xs font-medium text-ink-secondary xl:flex"
            title="Local time in Penang, Malaysia (UTC+8)"
          >
            <span className="h-2 w-2 shrink-0 bg-emerald" aria-hidden="true" />
            <span className="font-mono-hud">PG {time}</span>
          </div>

          <button
            type="button"
            onClick={onToggleSfx}
            aria-pressed={sfxOn}
            aria-label={sfxOn ? 'Mute retro sound effects' : 'Enable retro sound effects'}
            className={`inline-flex h-9 min-w-9 cursor-pointer items-center justify-center gap-2 border-2 px-3 font-mono-hud text-xs font-medium transition-colors ${
              sfxOn
                ? 'border-ink bg-aqua text-ink'
                : 'border-ink/25 bg-surface text-ink-secondary hover:border-ink hover:text-ink'
            }`}
          >
            {sfxOn ? (
              <Volume2 className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            )}
            <span className="hidden sm:inline">SFX:{sfxOn ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSelect();
              setMenuOpen(false);
              onStartQuest();
            }}
            className="pixel-btn hidden h-9 cursor-pointer bg-gold px-4 font-sans text-sm font-semibold text-ink hover:bg-gold-hover sm:inline-flex sm:items-center"
          >
            Start quest
          </button>

          <button
            type="button"
            onClick={() => {
              playBlip();
              setMenuOpen((prev) => !prev);
            }}
            className="pixel-btn inline-flex h-11 w-11 cursor-pointer items-center justify-center bg-surface text-ink lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label="Page reading XP progress"
        aria-valuenow={xpPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative h-2 w-full overflow-hidden border-t border-ink/30 bg-recessed"
      >
        <div
          className={`h-full w-full origin-left shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] transition-transform duration-100 ease-out ${
            isMax
              ? 'bg-gold'
              : 'bg-[linear-gradient(90deg,#166D45_0%,#26A67B_48%,#7CE8E1_82%,#F2B705_100%)]'
          }`}
          style={{ transform: `scaleX(${xpPercent / 100})` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-10"
        >
          {Array.from({ length: 10 }).map((_, idx) => (
            <span
              key={idx}
              className="border-r border-ink/20 last:border-r-0"
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8, scaleY: 0.97 }}
            animate={{ opacity: 1, y: 0, scaleY: 1, transition: { duration: 0.18, ease: EASE_ENTER } }}
            exit={{ opacity: 0, y: -6, scaleY: 0.98, transition: { duration: 0.12, ease: EASE_EXIT } }}
            className="origin-top border-t-2 border-ink bg-surface px-4 pb-5 pt-3 shadow-[0_6px_0_0_rgba(24,44,37,0.12)] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const active = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      playBlip();
                      setMenuOpen(false);
                    }}
                    className={`flex min-h-11 items-center justify-between border px-4 font-sans text-sm font-medium ${
                      active
                        ? 'border-2 border-ink bg-emerald text-canvas'
                        : 'border-ink/15 bg-recessed text-ink'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="h-2 w-2 bg-aqua" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-ink/15 pt-3 text-xs text-ink-secondary">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 bg-emerald" aria-hidden="true" />
                Penang, Malaysia
              </span>
              <span className="font-mono-hud text-ink">{time} MYT</span>
            </div>

            <button
              type="button"
              onClick={() => {
                playSelect();
                setMenuOpen(false);
                onStartQuest();
              }}
              className="pixel-btn mt-3 min-h-11 w-full cursor-pointer bg-gold px-4 font-sans text-sm font-semibold text-ink hover:bg-gold-hover"
            >
              Start your quest
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
