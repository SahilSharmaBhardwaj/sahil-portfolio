import { useRef, useState } from 'react';
import { PROJECTS, SITE, pad2, type ProjectItem } from '../data/portfolio';

interface WorkSectionProps {
  selectedProject: number;
  onSelectProject: (index: number, announce?: boolean) => void;
  onOpenArtwork: () => void;
}

export function WorkSection({ selectedProject, onSelectProject, onOpenArtwork }: WorkSectionProps) {
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pickerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pointerStartRef = useRef<{ x: number; y: number; id: number } | null>(null);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef<number | undefined>(undefined);
  const [statusMessage, setStatusMessage] = useState('');

  const total = PROJECTS.length;

  const selectWithAnnounce = (index: number, announce = true) => {
    const normalized = ((index % total) + total) % total;
    onSelectProject(normalized, announce);
    if (announce) {
      setStatusMessage(`${PROJECTS[normalized].title} selected. Project ${normalized + 1} of ${total}.`);
    }
  };

  const getPosition = (index: number): 'front' | 'right' | 'left' => {
    const offset = (index - selectedProject + total) % total;
    if (offset === 0) return 'front';
    if (offset === 1 || offset === 2) return 'right';
    return 'left';
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number, isCard: boolean) => {
    let next: number | undefined;
    if (event.key === 'ArrowRight') next = (index + 1) % total;
    else if (event.key === 'ArrowLeft') next = (index - 1 + total) % total;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = total - 1;
    else return;

    event.preventDefault();
    selectWithAnnounce(next);
    const refs = isCard ? cardRefs.current : pickerRefs.current;
    refs[next]?.focus({ preventScroll: true });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' || !event.isPrimary) return;
    pointerStartRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    pointerStartRef.current = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;

    selectWithAnnounce(selectedProject + (dx < 0 ? 1 : -1));
    suppressClickRef.current = true;
    window.clearTimeout(suppressTimerRef.current);
    suppressTimerRef.current = window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 350);
  };

  const clearPointer = () => {
    pointerStartRef.current = null;
  };

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-heading work-heading">
          <div>
            <p className="eyebrow">
              <span className="section-dot" aria-hidden="true" /> 01 / THE WORK
            </p>
            <h2 id="work-title">
              Selected work<span className="heading-count">({pad2(total)})</span>
            </h2>
          </div>
          <p>Research, product thinking and interface design across six recent projects.</p>
        </div>

        <div className="project-gallery gallery-ready">
          <div className="project-visual">
            <div
              className="card-deck"
              role="group"
              aria-label="Project cards"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={clearPointer}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') clearPointer();
              }}
            >
              {PROJECTS.map((project: ProjectItem, index: number) => {
                const position = getPosition(index);
                const isSelected = index === selectedProject;
                return (
                  <button
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className={`project-postcard ${project.className}`}
                    type="button"
                    data-project={project.id}
                    data-position={position}
                    aria-pressed={isSelected}
                    aria-controls={`project-panel-${project.id}`}
                    aria-label={`Select ${project.title}`}
                    onClick={(event) => {
                      if (suppressClickRef.current) {
                        event.preventDefault();
                        return;
                      }
                      selectWithAnnounce(project.id);
                    }}
                    onKeyDown={(event) => handleKeyDown(event, project.id, true)}
                  >
                    <span className="postcard-top">
                      <span>{project.category}</span>
                      <span>
                        {pad2(index + 1)} / {pad2(total)}
                      </span>
                    </span>
                    <span className="postcard-image">
                      <img
                        src={project.image}
                        width={project.width}
                        height={project.height}
                        loading="lazy"
                        decoding="async"
                        alt={project.alt}
                      />
                    </span>
                    <span className="postcard-caption">
                      <strong>{project.title}</strong>
                      <span>
                        {project.cardCaption[0]}
                        <br />
                        {project.cardCaption[1]}
                      </span>
                    </span>
                    <span className="postcard-bottom">
                      <span>{project.cardMeta}</span>
                      <span className="card-cue" aria-hidden="true">
                        {position === 'front' ? '✓' : '+'}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="deck-controls">
              <div className="deck-pagination">
                <button
                  type="button"
                  className="round-button"
                  data-step="-1"
                  aria-label="Previous project"
                  onClick={() => selectWithAnnounce(selectedProject - 1)}
                >
                  ←
                </button>
                <span className="deck-counter" aria-hidden="true">
                  <b>{pad2(selectedProject + 1)}</b> / {pad2(total)}
                </span>
                <button
                  type="button"
                  className="round-button"
                  data-step="1"
                  aria-label="Next project"
                  onClick={() => selectWithAnnounce(selectedProject + 1)}
                >
                  →
                </button>
              </div>
              <button type="button" className="enlarge-button" id="enlarge-artwork" onClick={onOpenArtwork}>
                Enlarge artwork <span aria-hidden="true">⤢</span>
              </button>
            </div>

            <div className="project-picker" role="group" aria-label="Select a project">
              {PROJECTS.map((project, index) => (
                <button
                  key={project.id}
                  ref={(el) => {
                    pickerRefs.current[index] = el;
                  }}
                  type="button"
                  data-project={project.id}
                  aria-pressed={index === selectedProject}
                  aria-controls={`project-panel-${project.id}`}
                  onClick={() => selectWithAnnounce(project.id)}
                  onKeyDown={(event) => handleKeyDown(event, project.id, false)}
                >
                  <span aria-hidden="true">{pad2(index + 1)}</span> {project.title}
                </button>
              ))}
            </div>
          </div>

          <div className="project-details">
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                className="project-info"
                id={`project-panel-${project.id}`}
                aria-labelledby={`project-title-${project.id}`}
                hidden={index !== selectedProject}
              >
                <p className="eyebrow">{project.eyebrow}</p>
                <h3 id={`project-title-${project.id}`}>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <p>{project.description}</p>
                <dl>
                  <dt>My focus</dt>
                  <dd>{project.focus}</dd>
                  <dt>The space</dt>
                  <dd>{project.space}</dd>
                </dl>
                <a className="button case-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  <span>View case study</span>
                  <span className="button-arrow" aria-hidden="true">
                    ↗
                  </span>
                  {project.caseLinkSrOnly && <span className="sr-only">{project.caseLinkSrOnly}</span>}
                </a>
                <span className="case-source">Full story on Behance</span>
              </article>
            ))}
          </div>
        </div>

        <p className="sr-only" id="project-status" role="status" aria-live="polite">
          {statusMessage}
        </p>

        <div className="work-footer">
          <span>EXPLORE THE FULL PROCESS</span>
          <a className="text-link" href={SITE.behanceUrl} target="_blank" rel="noopener noreferrer">
            More on Behance <span aria-hidden="true">↗</span>
            <span className="sr-only">, opens in a new tab</span>
          </a>
        </div>
      </div>
    </section>
  );
}
