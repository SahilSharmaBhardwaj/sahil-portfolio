import { useEffect, useRef } from 'react';
import { PROJECTS, pad2 } from '../data/portfolio';

interface ArtworkDialogProps {
  open: boolean;
  selectedProject: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function ArtworkDialog({ open, selectedProject, onClose, onStep }: ArtworkDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<Element | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof dialog.showModal !== 'function') return;

    if (open && !dialog.open) {
      lastFocusRef.current = document.activeElement;
      dialog.showModal();
      document.body.classList.add('modal-open');
      closeButtonRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    document.body.classList.remove('modal-open');
    onClose();
    const last = lastFocusRef.current;
    if (last instanceof HTMLElement && last.isConnected) {
      last.focus({ preventScroll: true });
    }
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      dialog.close();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    onStep(event.key === 'ArrowRight' ? 1 : -1);
  };

  const project = PROJECTS[selectedProject] ?? PROJECTS[0];

  return (
    <dialog
      ref={dialogRef}
      className="artwork-dialog"
      id="artwork-dialog"
      aria-labelledby="artwork-title"
      onClose={handleClose}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
    >
      <div className="dialog-bar">
        <div>
          <p className="eyebrow">A CLOSER LOOK</p>
          <h2 id="artwork-title" aria-live="polite" aria-atomic="true">
            {project.title}
          </h2>
        </div>
        <button
          ref={closeButtonRef}
          className="dialog-close round-button"
          type="button"
          aria-label="Close artwork preview"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
      </div>

      <div className="dialog-image-wrap">
        <img
          id="artwork-image"
          src={project.image}
          width={project.width}
          height={project.height}
          alt={project.alt}
        />
      </div>

      <div className="dialog-footer">
        <div className="deck-pagination">
          <button
            type="button"
            className="round-button"
            data-step="-1"
            aria-label="Preview previous project"
            onClick={() => onStep(-1)}
          >
            ←
          </button>
          <span className="dialog-counter">
            {pad2(selectedProject + 1)} / {pad2(PROJECTS.length)}
          </span>
          <button
            type="button"
            className="round-button"
            data-step="1"
            aria-label="Preview next project"
            onClick={() => onStep(1)}
          >
            →
          </button>
        </div>
        <a
          className="text-link"
          id="artwork-case-link"
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} case study on Behance, opens in a new tab`}
        >
          View case study ↗<span className="sr-only"> on Behance, opens in a new tab</span>
        </a>
      </div>
    </dialog>
  );
}
