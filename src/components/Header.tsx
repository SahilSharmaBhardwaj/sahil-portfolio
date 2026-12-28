import { useEffect, useState } from 'react';
import { SITE, pad2 } from '../data/portfolio';

interface HeaderProps {
  projectCount: number;
  onContactClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const NAV_HASHES = ['#work', '#about', '#writing'] as const;

export function Header({ projectCount, onContactClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkSection, setDarkSection] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.classList.toggle('mobile-menu-active', menuOpen);
    return () => document.body.classList.remove('mobile-menu-active');
  }, [menuOpen]);

  useEffect(() => {
    let pending = false;

    const updateScrollState = () => {
      const header = document.querySelector<HTMLElement>('.header');
      const headerHeight = header ? header.offsetHeight : 0;
      let current = '';
      NAV_HASHES.forEach((hash) => {
        const section = document.querySelector<HTMLElement>(hash);
        if (section && section.getBoundingClientRect().top <= headerHeight + 150) {
          current = hash;
        }
      });
      setActiveHash(current);
      setScrolled(window.scrollY > 10);

      const contactSection = document.querySelector<HTMLElement>('#contact');
      if (contactSection) {
        setDarkSection(contactSection.getBoundingClientRect().top <= headerHeight + 10);
      }

      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? Math.max(0, Math.min(1, window.scrollY / available)) : 0);
      pending = false;
    };

    const requestUpdate = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(updateScrollState);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    window.addEventListener('load', requestUpdate, { once: true });
    updateScrollState();

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      window.removeEventListener('load', requestUpdate);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleNavContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    onContactClick(e);
  };

  return (
    <>
      <div className="reading-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className={`header${scrolled ? ' is-scrolled' : ''}${darkSection ? ' is-dark-section' : ''}`}>
        <div className="header-inner">
          <a className="wordmark" href="#home" aria-label="Sahil Sharma, home">
            sahil sharma<span className="wordmark-dot" aria-hidden="true">.</span>
          </a>

          <button
            className="mobile-nav-toggle"
            id="mobile-nav-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>

          <nav className={`main-nav${menuOpen ? ' mobile-nav-open' : ''}`} id="main-nav" aria-label="Main navigation">
            <a href="#work" aria-current={activeHash === '#work' ? 'location' : undefined} onClick={closeMenu}>
              Work<span aria-hidden="true">{pad2(projectCount)}</span>
            </a>
            <a href="#about" aria-current={activeHash === '#about' ? 'location' : undefined} onClick={closeMenu}>
              About
            </a>
            <a href="#writing" aria-current={activeHash === '#writing' ? 'location' : undefined} onClick={closeMenu}>
              Notes
            </a>
            <a
              className="nav-resume"
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              Résumé <span aria-hidden="true">↗</span>
              <span className="sr-only">, opens in a new tab</span>
            </a>
            <a className="nav-contact mobile-only-contact" href="#contact" onClick={handleNavContact}>
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
          </nav>

          <a className="nav-contact desktop-only-contact" href="#contact" onClick={handleNavContact}>
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
    </>
  );
}
