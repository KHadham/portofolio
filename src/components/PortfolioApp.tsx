'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CONTACT_EMAIL,
  MODE_CONFIG,
  MODE_HASH,
  PROJECTS,
  resolveModeFromHash,
  type ModeKey,
  type ProjectItem,
} from '@/data/portfolio';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { MetricsStrip } from './MetricsStrip';
import { ProjectsSection } from './ProjectsSection';
import { DossierToolkitSection } from './DossierToolkitSection';
import { CareerSection } from './CareerSection';
import { ExpeditionArchiveSection } from './ExpeditionArchiveSection';
import { MediaProjectsSection } from './MediaProjectsSection';
import { BottomCta } from './BottomCta';
import { Footer } from './Footer';
import { ProjectModal } from './ProjectModal';
import { ContactModal } from './ContactModal';
import { Toast } from './Toast';

function legacyCopy(text: string): boolean {
  const previousFocus =
    document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  field.setSelectionRange(0, 99999);
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to legacy execCommand below if clipboard permission or context fails
  }
  return legacyCopy(text);
}

export function PortfolioApp() {
  const [mode, setModeState] = useState<ModeKey>('swe');
  const [morphRequest, setMorphRequest] = useState<{
    from: ModeKey | null;
    to: ModeKey;
    seq: number;
  }>({ from: null, to: 'swe', seq: 0 });
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactInitialMessage, setContactInitialMessage] = useState('');
  const [toastState, setToastState] = useState<{ message: string | null; seq: number }>({
    message: null,
    seq: 0,
  });

  const lastMorphFromRef = useRef<ModeKey>('field');
  const modeRef = useRef<ModeKey>('swe');
  modeRef.current = mode;

  const showToast = useCallback((message: string) => {
    setToastState((prev) => ({ message, seq: prev.seq + 1 }));
  }, []);

  const dismissToast = useCallback(() => {
    setToastState((prev) => ({ ...prev, message: null }));
  }, []);

  const applyMode = useCallback((nextMode: ModeKey, syncHash = true) => {
    const prevMode = modeRef.current;
    if (prevMode !== nextMode) {
      lastMorphFromRef.current = prevMode;
      setModeState(nextMode);
      setMorphRequest((req) => ({ from: prevMode, to: nextMode, seq: req.seq + 1 }));
    }

    if (
      syncHash &&
      typeof window !== 'undefined' &&
      window.history &&
      window.history.replaceState
    ) {
      window.history.replaceState(null, '', `#${MODE_HASH[nextMode]}`);
    }
  }, []);

  // Sync body[data-mode] attribute for theme variables and backdrop
  useEffect(() => {
    document.body.setAttribute('data-mode', mode);
  }, [mode]);

  // Initial URL hash resolution (#SWE, #FieldsOps, #Media) and hashchange listener
  useEffect(() => {
    const initialMode = resolveModeFromHash(window.location.hash);
    if (initialMode && initialMode !== 'swe') {
      setModeState(initialMode);
      setMorphRequest((req) => ({ from: null, to: initialMode, seq: req.seq + 1 }));
    }

    const handleHashChange = () => {
      const nextMode = resolveModeFromHash(window.location.hash);
      if (nextMode) {
        applyMode(nextMode, false);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [applyMode]);

  const handleReplayMorph = useCallback(() => {
    const current = modeRef.current;
    const fallbackOrder: Record<ModeKey, ModeKey> = {
      swe: 'field',
      field: 'swe',
      media: 'field',
    };
    const fromShape =
      lastMorphFromRef.current && lastMorphFromRef.current !== current
        ? lastMorphFromRef.current
        : fallbackOrder[current];
    setMorphRequest((req) => ({ from: fromShape, to: current, seq: req.seq + 1 }));
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const copied = await writeToClipboard(CONTACT_EMAIL);
    showToast(copied ? `Copied ${CONTACT_EMAIL} to clipboard` : `Email: ${CONTACT_EMAIL}`);
  }, [showToast]);

  const handleCopyEmailInline = useCallback(async () => {
    return writeToClipboard(CONTACT_EMAIL);
  }, []);

  const handleOpenContact = useCallback(() => {
    setContactInitialMessage('');
    setContactOpen(true);
  }, []);

  const handleInquireAboutProject = useCallback((projectTitle: string) => {
    setActiveProject(null);
    setContactInitialMessage(`Hi, I'd like to discuss your work on "${projectTitle}". `);
    setContactOpen(true);
  }, []);

  const handleContactSuccess = useCallback(
    (name: string, pillar: ModeKey | 'multi') => {
      const pillarNames: Record<ModeKey | 'multi', string> = {
        swe: 'Frontend SWE',
        field: 'Field & Travel Ops',
        media: 'Media Production',
        multi: 'Cross-Domain',
      };
      showToast(
        `Thanks ${name || 'there'}! Your ${pillarNames[pillar] || 'project'} inquiry has been drafted.`,
      );
    },
    [showToast],
  );

  const config = MODE_CONFIG[mode];
  const filteredProjects = PROJECTS.filter((project) => project.pillars.includes(mode));
  const isAnyModalOpen = activeProject !== null || contactOpen;

  return (
    <>
      {/* Ambient Mode Backdrop */}
      <div className="mode-backdrop" aria-hidden="true" />

      {/* Main Page Wrapper */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Header
          mode={mode}
          subtitle={config.subtitle}
          onSelectMode={(next) => applyMode(next, true)}
          onCopyEmail={handleCopyEmail}
          onOpenContact={handleOpenContact}
        />

        <main
          id="top"
          className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16"
        >
          <HeroSection
            mode={mode}
            config={config}
            morphRequest={morphRequest}
            onSelectMode={(next) => applyMode(next, true)}
            onReplayMorph={handleReplayMorph}
            onOpenContact={handleOpenContact}
          />

          <MetricsStrip mode={mode} metrics={config.metrics} />

          {mode === 'field' ? (
            <ExpeditionArchiveSection />
          ) : mode === 'media' ? (
            <MediaProjectsSection />
          ) : (
            <ProjectsSection
              mode={mode}
              config={config}
              projects={filteredProjects}
              onOpenProject={setActiveProject}
            />
          )}

          <DossierToolkitSection mode={mode} config={config} />

          {mode === 'swe' ? <CareerSection /> : null}
        </main>

        <Footer onSelectMode={(next) => applyMode(next, true)} />

        <BottomCta mode={mode} config={config} onCopyEmail={handleCopyEmail} />
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquire={handleInquireAboutProject}
      />

      <ContactModal
        open={contactOpen}
        defaultPillar={mode}
        initialMessage={contactInitialMessage}
        onClose={() => setContactOpen(false)}
        onSubmitSuccess={handleContactSuccess}
        onCopyEmailInline={handleCopyEmailInline}
      />

      <Toast
        message={toastState.message}
        seq={toastState.seq}
        suppressed={isAnyModalOpen}
        onDismiss={dismissToast}
      />
    </>
  );
}
