import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArtworkDialog } from './components/ArtworkDialog';
import { ClickSpark } from './components/ClickSpark';
import { ContactSection } from './components/ContactSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PixelIntro } from './components/PixelIntro';
import { ResearchSection } from './components/ResearchSection';
import { ToolboxSection } from './components/ToolboxSection';
import { WorkSection } from './components/WorkSection';
import { WritingSection } from './components/WritingSection';
import { PROJECTS, SITE } from './data/portfolio';

function getInitialUserPaused(): boolean {
  try {
    return window.localStorage.getItem('sahil-motion') === 'paused';
  } catch {
    return false;
  }
}

export function App() {
  const [selectedProject, setSelectedProject] = useState(0);
  const [artworkOpen, setArtworkOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [userPaused, setUserPaused] = useState(getInitialUserPaused);
  const [docHidden, setDocHidden] = useState(() => document.hidden);

  const [copyStatus, setCopyStatus] = useState('');
  const [copyStatusColor, setCopyStatusColor] = useState('#e2e4ec');
  const [emailCopiedLabel, setEmailCopiedLabel] = useState(false);
  const copyTimerRef = useRef<number | undefined>(undefined);
  const labelTimerRef = useRef<number | undefined>(undefined);

  const globalPaused = userPaused || reducedMotion || docHidden;
  const pausedRef = useRef(globalPaused);
  pausedRef.current = globalPaused;
  const isMotionPaused = useCallback(() => pausedRef.current, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    const onVisibility = () => setDocHidden(document.hidden);
    mq.addEventListener('change', onChange);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      mq.removeEventListener('change', onChange);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = globalPaused ? 'paused' : 'running';
  }, [globalPaused]);

  /* Content is visible by default. An observer adds a brief entrance only once. */
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.unobserve(entry.target);
          if (pausedRef.current) return;
          entry.target.classList.add('is-entering');
          entry.target.addEventListener(
            'animationend',
            () => entry.target.classList.remove('is-entering'),
            { once: true },
          );
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('.section-heading, .about-grid, .principles, .story').forEach((el) => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleSelectProject = useCallback((index: number) => {
    const total = PROJECTS.length;
    setSelectedProject(((index % total) + total) % total);
  }, []);

  const handleToggleAmbientMotion = useCallback(() => {
    setUserPaused((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('sahil-motion', next ? 'paused' : 'running');
      } catch {
        /* Optional local preference. */
      }
      return next;
    });
  }, []);

  const handleEmailClick = useCallback(
    async (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, isCopyButton = false) => {
      const target = e.currentTarget;
      const isNavContact = target.classList.contains('nav-contact');

      if (isCopyButton) e.preventDefault();
      if (isNavContact) {
        e.preventDefault();
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
      }

      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(SITE.email);
          copied = true;
        }
      } catch {
        copied = false;
      }

      window.clearTimeout(copyTimerRef.current);
      setCopyStatusColor(copied ? '#e2e4ec' : '#b8bac6');
      setCopyStatus(
        copied
          ? `Email copied to clipboard (${SITE.email}) ✓`
          : `Opening mail app (${SITE.email})...`,
      );
      copyTimerRef.current = window.setTimeout(() => setCopyStatus(''), 4500);

      if (isCopyButton) {
        setEmailCopiedLabel(true);
        window.clearTimeout(labelTimerRef.current);
        labelTimerRef.current = window.setTimeout(() => setEmailCopiedLabel(false), 3000);
      }
    },
    [],
  );

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to selected work
      </a>
      <PixelIntro reducedMotion={reducedMotion} />

      <Header projectCount={PROJECTS.length} onContactClick={handleEmailClick} />

      <main>
        <Hero isMotionPaused={isMotionPaused} paused={globalPaused} />
        <WorkSection
          selectedProject={selectedProject}
          onSelectProject={handleSelectProject}
          onOpenArtwork={() => setArtworkOpen(true)}
        />
        <ResearchSection />
        <AboutSection />
        <ToolboxSection
          userPaused={userPaused}
          reducedMotion={reducedMotion}
          globalPaused={globalPaused}
        />
        <WritingSection />
        <ContactSection
          copyStatus={copyStatus}
          copyStatusColor={copyStatusColor}
          emailCopiedLabel={emailCopiedLabel}
          userPaused={userPaused}
          reducedMotion={reducedMotion}
          onEmailClick={handleEmailClick}
          onToggleAmbientMotion={handleToggleAmbientMotion}
        />
      </main>

      <ArtworkDialog
        open={artworkOpen}
        selectedProject={selectedProject}
        onClose={() => setArtworkOpen(false)}
        onStep={(delta) => handleSelectProject(selectedProject + delta)}
      />

      <ClickSpark isMotionPaused={isMotionPaused} />
    </>
  );
}
