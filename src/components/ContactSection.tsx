import { SITE } from '../data/portfolio';
import { WarpText } from './WarpText';

interface ContactSectionProps {
  copyStatus: string;
  copyStatusColor: string;
  emailCopiedLabel: boolean;
  userPaused: boolean;
  reducedMotion: boolean;
  onEmailClick: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, isCopyButton?: boolean) => void;
  onToggleAmbientMotion: () => void;
}

export function ContactSection({
  copyStatus,
  copyStatusColor,
  emailCopiedLabel,
  userPaused,
  reducedMotion,
  onEmailClick,
  onToggleAmbientMotion,
}: ContactSectionProps) {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-topline">
          <p className="eyebrow">
            <span className="section-dot" aria-hidden="true" /> 05 / CONTACT
          </p>
          <span>{SITE.location.toUpperCase()}</span>
        </div>

        <div className="contact-main">
          <div>
            <h2 id="contact-title" className="contact-title">
              Let’s work <em>together.</em>
            </h2>
            <p>For design opportunities, collaborations, or a conversation about the work.</p>
            <div className="contact-actions">
              <a
                className="button"
                href={`mailto:${SITE.email}`}
                id="open-contact-form"
                onClick={(e) => onEmailClick(e)}
              >
                <span>Let’s talk</span>
                <span className="button-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <button
                className="text-link"
                type="button"
                id="copy-email"
                onClick={(e) => onEmailClick(e, true)}
              >
                {emailCopiedLabel ? (
                  'Copied ✓'
                ) : (
                  <>
                    Copy email <span aria-hidden="true">⧉</span>
                  </>
                )}
              </button>
            </div>
            <p id="copy-status" className="copy-status" role="status" aria-live="polite" style={{ color: copyStatusColor }}>
              {copyStatus}
            </p>
            <a className="email-address" href={`mailto:${SITE.email}`} onClick={(e) => onEmailClick(e)}>
              {SITE.email}
            </a>
          </div>
        </div>

        <footer className="footer">
          <WarpText text="sahil sharma." />
          <div className="footer-bottom">
            <span>SAHIL SHARMA · UX / UI DESIGN</span>
            <div className="social-links">
              <a href={SITE.behanceUrl} target="_blank" rel="noopener noreferrer">
                Behance ↗<span className="sr-only">, opens in a new tab</span>
              </a>
              <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗<span className="sr-only">, opens in a new tab</span>
              </a>
              <a href={SITE.mediumUrl} target="_blank" rel="noopener noreferrer">
                Medium ↗<span className="sr-only">, opens in a new tab</span>
              </a>
              <a href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer">
                Résumé ↗<span className="sr-only">, opens in a new tab</span>
              </a>
            </div>
            <button
              type="button"
              className="ambient-toggle"
              id="ambient-motion"
              disabled={reducedMotion}
              aria-pressed={userPaused || reducedMotion}
              onClick={onToggleAmbientMotion}
            >
              {reducedMotion ? 'Reduced motion' : userPaused ? 'Resume motion' : 'Pause motion'}
            </button>
            <a className="back-top" href="#home" aria-label="Back to top">
              ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
