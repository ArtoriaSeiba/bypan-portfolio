import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  BRIEF_BUDGETS,
  BRIEF_PROJECT_TYPES,
  BRIEF_TIMELINES,
  STUDIO,
} from '../data/portfolio';
import { formatPenangTime } from './Navbar';
import { playBlip } from '../utils/sfx';
import { EASE_ENTER, VIEWPORT_ONCE } from '../utils/motion';
import { motion } from 'motion/react';

interface ContactSectionProps {
  selectedService: string;
  referenceProject: string | null;
  onSelectService: (service: string) => void;
  onNotify: (message: string) => void;
}

export function ContactSection({
  selectedService,
  referenceProject,
  onSelectService,
  onNotify,
}: ContactSectionProps) {
  const [timeline, setTimeline] = useState(BRIEF_TIMELINES[1]);
  const [budget, setBudget] = useState(BRIEF_BUDGETS[1]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [time, setTime] = useState<string>(() => formatPenangTime());
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'brief' | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatPenangTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (referenceProject) {
      setNotes((prev) =>
        prev.trim().length === 0
          ? `Interested in a build similar to ${referenceProject}.`
          : prev
      );
    }
  }, [referenceProject]);

  const briefText = useMemo(() => {
    const lines = [
      `Hi Irfan,`,
      ``,
      `I’d like to start a project via bypan.my:`,
      `• Project type: ${selectedService}`,
      `• Timeline: ${timeline}`,
      `• Estimated budget: ${budget}`,
    ];
    if (name.trim()) lines.push(`• Name: ${name.trim()}`);
    if (company.trim()) lines.push(`• Brand / Company: ${company.trim()}`);
    if (referenceProject) lines.push(`• Reference quest: ${referenceProject}`);
    if (notes.trim()) {
      lines.push(``, `Details:`, notes.trim());
    }
    return lines.join('\n');
  }, [selectedService, timeline, budget, name, company, referenceProject, notes]);

  const whatsappHref = `https://wa.me/${STUDIO.phoneDigits}?text=${encodeURIComponent(briefText)}`;
  const emailSubject = `[bypan.my] ${selectedService}${company.trim() ? ` | ${company.trim()}` : ''}`;
  const mailtoHref = `mailto:${STUDIO.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(briefText)}`;

  const copyValue = async (text: string, field: 'email' | 'phone' | 'brief', toastMsg: string) => {
    playBlip();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      onNotify(toastMsg);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      onNotify('Copy failed: please select and copy manually');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pixel-grid-bg py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Direct Contact + What happens next (ordered cleanly on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.32, ease: EASE_ENTER }}
            className="flex h-full flex-col justify-between gap-5 lg:col-span-5 lg:gap-6"
          >
            <div>
              <p className="inline-flex items-center gap-2 font-arcade text-[9px] text-emerald">
                <span className="h-2 w-2 shrink-0 bg-emerald" aria-hidden="true" />
                <span>Chapter 04 · Start your quest</span>
              </p>
              <h2
                id="contact-heading"
                className="font-pixel mt-2 text-[clamp(1.75rem,5.5vw,2.8rem)] font-bold leading-[1.08] text-ink sm:mt-3"
              >
                Put your project next{' '}
                <span className="text-emerald">on the map</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:mt-4 sm:text-base">
                Pick your scope on the Guild Quest Board and send it straight to WhatsApp or email. No dead contact forms, no agency queue.
              </p>

              <div className="pixel-panel-lg mt-5 p-4 sm:mt-6 sm:p-5">
                <div className="flex items-center justify-between gap-3 border-b border-ink/15 pb-3">
                  <span className="inline-flex items-center gap-2 font-mono-hud text-xs font-medium text-ink">
                    <span className="h-2 w-2 bg-emerald" aria-hidden="true" />
                    Accepting projects
                  </span>
                  <span className="font-mono-hud text-xs text-ink-muted">
                    PG {time} MYT
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:mt-4 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => copyValue(STUDIO.email, 'email', 'Email copied')}
                    className="tap-press flex min-h-14 w-full min-w-0 cursor-pointer items-center justify-between gap-3 border border-ink/20 bg-recessed px-4 py-2.5 text-left transition-colors hover:border-ink hover:bg-surface"
                  >
                    <div className="min-w-0">
                      <span className="block font-arcade text-[8px] text-ink-muted">
                        Email
                      </span>
                      <span className="mt-1 block text-sm font-medium text-ink [overflow-wrap:anywhere]">
                        {STUDIO.email}
                      </span>
                    </div>
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 shrink-0 text-emerald" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => copyValue(STUDIO.phoneDisplay, 'phone', 'Phone number copied')}
                    className="tap-press flex min-h-14 w-full min-w-0 cursor-pointer items-center justify-between gap-3 border border-ink/20 bg-recessed px-4 py-2.5 text-left transition-colors hover:border-ink hover:bg-surface"
                  >
                    <div className="min-w-0">
                      <span className="block font-arcade text-[8px] text-ink-muted">
                        WhatsApp / Phone
                      </span>
                      <span className="font-mono-hud mt-1 block text-sm font-medium text-ink [overflow-wrap:anywhere]">
                        {STUDIO.phoneDisplay}
                      </span>
                    </div>
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 shrink-0 text-emerald" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-3 text-xs text-ink-secondary sm:mt-4 sm:pt-4">
                  <span>{STUDIO.replyWindow}</span>
                  <div className="flex items-center gap-4 font-sans font-medium text-ink">
                    <a
                      href={STUDIO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1 underline decoration-1 decoration-emerald underline-offset-4 hover:text-emerald"
                    >
                      GitHub
                      <ExternalLink className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                    <a
                      href={STUDIO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1 underline decoration-1 decoration-emerald underline-offset-4 hover:text-emerald"
                    >
                      LinkedIn
                      <ExternalLink className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* What happens next (hidden on mobile to shorten scroll; shown md+) */}
            <div className="pixel-panel-lg hidden flex-1 flex-col justify-between overflow-hidden lg:flex">
              <div className="console-titlebar flex items-center justify-between border-b-2 border-ink bg-ink px-4 py-3">
                <span className="font-arcade text-[9px] text-canvas">
                  What happens next
                </span>
                <span className="h-2 w-2 bg-aqua" aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <ol className="flex flex-1 flex-col justify-between gap-4">
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-ink/30 bg-recessed font-mono-hud text-xs font-medium text-emerald">
                      01
                    </span>
                    <div>
                      <p className="font-pixel text-sm font-bold text-ink">Scope &amp; Fixed Quote</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        Direct reply within 24 hours in EN or BM with clear deliverables, milestone dates, and honest pricing.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-ink/30 bg-recessed font-mono-hud text-xs font-medium text-emerald">
                      02
                    </span>
                    <div>
                      <p className="font-pixel text-sm font-bold text-ink">Direct Solo Build</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        No account managers or handoffs. Test live staging links early on your own phone and laptop.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-ink/30 bg-recessed font-mono-hud text-xs font-medium text-emerald">
                      03
                    </span>
                    <div>
                      <p className="font-pixel text-sm font-bold text-ink">Clean Launch &amp; Handover</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        Domain, SSL, cross-device QA, and full ownership of your code and CMS editing access.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-ink/30 bg-recessed font-mono-hud text-xs font-medium text-emerald">
                      04
                    </span>
                    <div>
                      <p className="font-pixel text-sm font-bold text-ink">Post-Launch Support</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        Dedicated support window for quick tweaks and team walkthroughs after go-live.
                      </p>
                    </div>
                  </li>
                </ol>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 pt-4 font-mono-hud text-xs text-ink-muted">
                  <span>{STUDIO.location} · EN &amp; BM</span>
                  <span className="text-emerald">Direct solo studio</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Interactive Guild Quest Board Brief Composer */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.32, delay: 0.07, ease: EASE_ENTER }}
            className="pixel-panel-lg p-4 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3 sm:pb-4">
              <div>
                <h3 className="font-pixel text-lg font-bold text-ink">Guild Quest Board</h3>
                <p className="text-xs text-ink-secondary">
                  Select options below to auto-build your WhatsApp or email brief
                </p>
              </div>
              {referenceProject && (
                <span className="font-mono-hud text-xs text-emerald">
                  Ref: {referenceProject}
                </span>
              )}
            </div>

            <div className="mt-4 space-y-4 sm:mt-5 sm:space-y-5">
              {/* 01 Project Type */}
              <div>
                <label className="font-arcade block text-[9px] text-emerald">
                  01 · Project class
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:mt-3">
                  {BRIEF_PROJECT_TYPES.map((type) => {
                    const active = selectedService === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          playBlip();
                          onSelectService(type);
                        }}
                        aria-pressed={active}
                        className={`tap-press flex min-h-11 min-w-0 cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left font-sans text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                          active
                            ? 'border-2 border-ink bg-emerald text-canvas'
                            : 'border-ink/20 bg-recessed text-ink hover:border-ink hover:bg-surface'
                        }`}
                      >
                        <span className="leading-tight">{type}</span>
                        <span
                          className={`hidden h-2 w-2 shrink-0 sm:inline-block ${
                            active ? 'bg-gold' : 'border border-ink/30 bg-surface'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 02 Timeline */}
              <div>
                <label className="font-arcade block text-[9px] text-emerald">
                  02 · Timeline
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2 sm:mt-3">
                  {BRIEF_TIMELINES.map((option) => {
                    const active = timeline === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          playBlip();
                          setTimeline(option);
                        }}
                        aria-pressed={active}
                        className={`tap-press inline-flex min-h-10 cursor-pointer items-center border px-3 py-2 font-sans text-xs font-medium transition-colors sm:min-h-11 sm:px-4 sm:text-sm ${
                          active
                            ? 'border-2 border-ink bg-emerald text-canvas'
                            : 'border-ink/20 bg-recessed text-ink hover:border-ink hover:bg-surface'
                        }`}
                      >
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 03 Budget */}
              <div>
                <label className="font-arcade block text-[9px] text-emerald">
                  03 · Budget (MYR)
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2 sm:mt-3">
                  {BRIEF_BUDGETS.map((option) => {
                    const active = budget === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          playBlip();
                          setBudget(option);
                        }}
                        aria-pressed={active}
                        className={`tap-press inline-flex min-h-10 cursor-pointer items-center border px-3 py-2 font-sans text-xs font-medium transition-colors sm:min-h-11 sm:px-4 sm:text-sm ${
                          active
                            ? 'border-2 border-ink bg-emerald text-canvas'
                            : 'border-ink/20 bg-recessed text-ink hover:border-ink hover:bg-surface'
                        }`}
                      >
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Inputs (16px minimum font size + /break-ui limits) */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block font-sans text-xs font-medium text-ink-secondary"
                  >
                    Your name (optional)
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    maxLength={80}
                    autoComplete="name"
                    enterKeyHint="next"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nur Zahidah"
                    className="mt-1.5 min-h-12 w-full border border-ink/30 bg-recessed px-4 py-2 text-base text-ink placeholder:text-ink-muted focus:border-2 focus:border-emerald focus:bg-surface focus:outline-none sm:mt-2"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brief-company"
                    className="block font-sans text-xs font-medium text-ink-secondary"
                  >
                    Brand / company (optional)
                  </label>
                  <input
                    id="brief-company"
                    type="text"
                    maxLength={100}
                    autoComplete="organization"
                    enterKeyHint="next"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Artoria Sdn Bhd"
                    className="mt-1.5 min-h-12 w-full border border-ink/30 bg-recessed px-4 py-2 text-base text-ink placeholder:text-ink-muted focus:border-2 focus:border-emerald focus:bg-surface focus:outline-none sm:mt-2"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="brief-notes"
                  className="block font-sans text-xs font-medium text-ink-secondary"
                >
                  Short project notes (optional)
                </label>
                <textarea
                  id="brief-notes"
                  rows={3}
                  maxLength={600}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Goals, pages needed, or existing links"
                  className="mt-1.5 w-full resize-y border border-ink/30 bg-recessed px-4 py-3 text-base text-ink placeholder:text-ink-muted focus:border-2 focus:border-emerald focus:bg-surface focus:outline-none sm:mt-2"
                />
              </div>

              {/* Brief Live Preview */}
              <div className="border-2 border-ink bg-recessed">
                <div className="console-titlebar flex items-center justify-between gap-2 border-b-2 border-ink bg-ink px-4 py-2">
                  <span className="font-arcade text-[9px] text-canvas">
                    Brief preview
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono-hud text-xs text-canvas/85">
                    <span className="h-2 w-2 bg-aqua" aria-hidden="true" />
                    Ready
                  </span>
                </div>
                <pre className="whitespace-pre-wrap break-words px-4 py-3 font-sans text-xs leading-relaxed text-ink">
                  {briefText}
                </pre>
              </div>

              {/* Dispatch Actions */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playBlip()}
                  className="pixel-btn tap-press inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-gold px-4 font-sans text-sm font-semibold text-ink hover:bg-gold-hover"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Send WhatsApp</span>
                </a>
                <div className="flex gap-2.5 sm:flex-1 sm:gap-3">
                  <a
                    href={mailtoHref}
                    onClick={() => playBlip()}
                    className="pixel-btn tap-press inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-emerald px-4 font-sans text-sm font-medium text-canvas hover:bg-emerald-hover"
                  >
                    <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Send Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(briefText, 'brief', 'Brief copied')}
                    className="pixel-btn tap-press inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 bg-surface px-4 font-sans text-sm font-medium text-ink hover:bg-recessed"
                  >
                    {copiedField === 'brief' ? (
                      <Check className="h-4 w-4 shrink-0 text-emerald" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{copiedField === 'brief' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
