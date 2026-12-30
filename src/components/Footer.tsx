import { ArrowUp } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { STUDIO } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-surface pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-[1560px] flex-col items-start justify-between gap-3 px-4 py-5 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-6 lg:px-10 xl:px-12">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#top"
            className="console-titlebar inline-flex items-center gap-2 border-2 border-ink bg-emerald px-2 py-1 text-canvas shadow-[2px_2px_0_0_#182C25]"
            aria-label="Back to top"
          >
            <BrandMark size={20} />
            <span className="font-pixel text-sm font-bold">bypan.</span>
          </a>
          <span className="font-mono-hud text-xs text-ink-muted">
            © 2026 {STUDIO.shortName} · {STUDIO.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-sans text-sm font-medium text-ink-secondary">
          <a href="#quests" className="inline-flex h-9 items-center transition-colors hover:text-emerald">Quests</a>
          <a href="#services" className="inline-flex h-9 items-center transition-colors hover:text-emerald">Services</a>
          <a href="#playbook" className="inline-flex h-9 items-center transition-colors hover:text-emerald">Playbook</a>
          <a href="#armory" className="inline-flex h-9 items-center transition-colors hover:text-emerald">Armory</a>
          <a
            href="#top"
            className="inline-flex h-9 items-center gap-2 border border-ink/25 bg-recessed px-3 font-sans text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-surface"
          >
            <span>Top</span>
            <ArrowUp className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
