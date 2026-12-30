import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuestShowcase } from './components/QuestShowcase';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { QuestModal } from './components/QuestModal';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import {
  BRIEF_PROJECT_TYPES,
  QUESTS,
  STUDIO,
  type QuestProject,
} from './data/portfolio';
import { playConfirm, setSfxEnabled } from './utils/sfx';

export default function App() {
  const [activeSection, setActiveSection] = useState('');
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [sfxOn, setSfxOn] = useState(true);
  const [dossierProject, setDossierProject] = useState<QuestProject | null>(null);
  const [dossierScreenIdx, setDossierScreenIdx] = useState(0);
  const [selectedService, setSelectedService] = useState<string>(BRIEF_PROJECT_TYPES[0]);
  const [referenceProject, setReferenceProject] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const recordDiscovery = useCallback((_id: string) => {}, []);

  const xpPercent = Math.round(scrollProgress * 100);

  const handleToggleSfx = useCallback(() => {
    setSfxOn((prev) => {
      const next = !prev;
      setSfxEnabled(next);
      if (next) playConfirm();
      notify(next ? 'SFX enabled' : 'SFX muted');
      return next;
    });
  }, [notify]);

  useEffect(() => {
    const navIds = ['quests', 'services', 'playbook', 'armory'];
    let ticking = false;

    const updateScroll = () => {
      ticking = false;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      let ratio = 0;
      if (window.scrollY <= 2 || docHeight <= 0) {
        ratio = 0;
      } else if (window.scrollY >= docHeight - 2) {
        ratio = 1;
      } else {
        ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
      }
      setScrollProgress(ratio);

      const probe = window.scrollY + 130;
      const questsEl = document.getElementById('quests');
      if (!questsEl || probe < questsEl.offsetTop) {
        setActiveSection('');
        return;
      }

      const contactEl = document.getElementById('contact');
      if (contactEl && probe >= contactEl.offsetTop) {
        setActiveSection('contact');
        return;
      }

      let current = 'quests';
      for (const id of navIds) {
        const el = document.getElementById(id);
        if (el && probe >= el.offsetTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    const ro = new ResizeObserver(() => onScroll());
    ro.observe(document.body);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      ro.disconnect();
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const scrollToContact = useCallback(
    (service?: string, refTitle?: string) => {
      if (service) setSelectedService(service);
      if (refTitle !== undefined) setReferenceProject(refTitle);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleJumpStage = useCallback(
    (idx: number) => {
      setActiveStageIndex(idx);
      recordDiscovery(`stage-${QUESTS[idx].id}`);
      scrollToSection('quests');
    },
    [recordDiscovery, scrollToSection]
  );

  const handleJumpToQuestId = useCallback(
    (questId: string) => {
      const idx = QUESTS.findIndex((q) => q.id === questId);
      if (idx >= 0) {
        handleJumpStage(idx);
        notify(`Loaded ${QUESTS[idx].stageCode}: ${QUESTS[idx].shortTitle}`);
      }
    },
    [handleJumpStage, notify]
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(STUDIO.email);
      setEmailCopied(true);
      notify('Email copied');
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      notify('Please copy manually: ' + STUDIO.email);
    }
  }, [notify]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Navbar
          activeSection={activeSection}
          xpPercent={xpPercent}
          sfxOn={sfxOn}
          onToggleSfx={handleToggleSfx}
          onStartQuest={() => scrollToContact()}
        />

        <main id="main">
          <Hero
            onStartQuest={() => scrollToContact()}
            onExploreQuests={() => scrollToSection('quests')}
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
          />

          <QuestShowcase
            activeIdx={activeStageIndex}
            onSelectStage={setActiveStageIndex}
            onOpenDossier={(project, screenIdx = 0) => {
              setDossierScreenIdx(screenIdx);
              setDossierProject(project);
              recordDiscovery(`dossier-${project.id}`);
            }}
            onStartSimilar={(serviceMatch, projectTitle) => {
              scrollToContact(serviceMatch, projectTitle);
              notify(`Pre-filled brief for ${projectTitle}`);
            }}
            onDiscover={recordDiscovery}
          />

          <ServicesSection
            onSelectService={(serviceMatch) => {
              setReferenceProject(null);
              scrollToContact(serviceMatch, undefined);
              notify(`Quest class set: ${serviceMatch}`);
            }}
          />

          <ProcessSection />

          <AboutSection
            onJumpToQuest={handleJumpToQuestId}
            onDiscover={recordDiscovery}
          />

          <ContactSection
            selectedService={selectedService}
            referenceProject={referenceProject}
            onSelectService={setSelectedService}
            onNotify={notify}
          />
        </main>

        <Footer />

        <QuestModal
          project={dossierProject}
          initialScreenIndex={dossierScreenIdx}
          onClose={() => setDossierProject(null)}
          onBuildSimilar={(serviceMatch, projectTitle) => {
            setDossierProject(null);
            scrollToContact(serviceMatch, projectTitle);
            notify(`Pre-filled brief for ${projectTitle}`);
          }}
        />

        <Toast message={toast} />
      </div>
    </MotionConfig>
  );
}
