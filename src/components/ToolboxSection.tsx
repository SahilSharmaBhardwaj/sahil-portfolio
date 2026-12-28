import { useEffect, useRef, useState } from 'react';
import { CODE_MOTION_TOOLS, DESIGN_TOOLS, type ToolItem } from '../data/portfolio';

interface ToolboxSectionProps {
  userPaused: boolean;
  reducedMotion: boolean;
  globalPaused: boolean;
}

function ToolList({ items, ariaLabel, duplicate }: { items: ToolItem[]; ariaLabel?: string; duplicate?: boolean }) {
  return (
    <ul
      className="tool-list"
      aria-label={duplicate ? undefined : ariaLabel}
      aria-hidden={duplicate ? true : undefined}
      {...(duplicate ? { inert: true } : {})}
    >
      {items.map((tool) => (
        <li key={tool.label}>
          <span className={tool.symbolClassName} aria-hidden="true">
            {tool.isFigmaMark ? (
              <>
                <i />
                <i />
                <i />
                <i />
                <i />
              </>
            ) : (
              tool.symbol
            )}
          </span>
          {tool.label}
        </li>
      ))}
    </ul>
  );
}

export function ToolboxSection({ userPaused, reducedMotion, globalPaused }: ToolboxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [toolsPaused, setToolsPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const toolbox = sectionRef.current;
    if (!toolbox || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setOffscreen(!entry.isIntersecting));
      },
      { rootMargin: '100px' },
    );
    observer.observe(toolbox);
    return () => observer.disconnect();
  }, []);

  const isPaused = globalPaused || toolsPaused;
  const labelText = reducedMotion
    ? 'Reduced motion is on'
    : userPaused
      ? 'Motion is paused'
      : toolsPaused
        ? 'Resume tools'
        : 'Pause tools';

  return (
    <section
      ref={sectionRef}
      className={`toolbox marquee-ready${isPaused ? ' is-paused' : ''}${offscreen ? ' is-offscreen' : ''}`}
      id="tools"
      aria-labelledby="tools-title"
    >
      <div className="wrap tools-heading">
        <div>
          <p className="eyebrow">03 / TOOLKIT</p>
          <h2 id="tools-title">Tools for the process.</h2>
        </div>
        <div className="tools-intro">
          <p>Design, code, motion and AI. The tools I bring into the process.</p>
          <button
            className="motion-toggle"
            id="tools-motion"
            type="button"
            disabled={userPaused || reducedMotion}
            aria-pressed={isPaused}
            aria-controls="tools-belt"
            onClick={() => setToolsPaused((prev) => !prev)}
          >
            <span className="motion-icon" aria-hidden="true">
              {isPaused ? '▷' : 'Ⅱ'}
            </span>
            <span className="motion-label">{labelText}</span>
          </button>
        </div>
      </div>

      <div className="tools-belt" id="tools-belt">
        <div className="tool-lane">
          <div className="tool-track">
            <ToolList items={DESIGN_TOOLS} ariaLabel="Design tools" />
            <ToolList items={DESIGN_TOOLS} duplicate />
          </div>
        </div>
        <div className="tool-lane lane-reverse">
          <div className="tool-track">
            <ToolList items={CODE_MOTION_TOOLS} ariaLabel="Code, motion and AI tools" />
            <ToolList items={CODE_MOTION_TOOLS} duplicate />
          </div>
        </div>
      </div>

      <div className="tools-footnote wrap">
        <span>DESIGN / PROTOTYPE / BUILD</span>
        <span aria-hidden="true">↔</span>
      </div>
    </section>
  );
}
