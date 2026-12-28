import { useEffect, useRef, useState } from 'react';

interface PixelIntroProps {
  reducedMotion: boolean;
}

export function PixelIntro({ reducedMotion }: PixelIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(() => reducedMotion);

  useEffect(() => {
    const pageIntro = containerRef.current;
    if (!pageIntro || reducedMotion || done) {
      document.body.classList.remove('page-intro-active');
      if (reducedMotion && !done) setDone(true);
      return;
    }

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const cellSize = Math.max(48, Math.ceil(Math.sqrt((viewportWidth * viewportHeight) / 260)));
    const columns = Math.ceil(viewportWidth / cellSize);
    const rows = Math.ceil(viewportHeight / cellSize);
    const pixels: Array<{ el: HTMLSpanElement; distance: number }> = [];

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const pixel = document.createElement('span');
        pixel.className = 'page-pixel-intro__pixel';
        pixel.style.left = `${column * cellSize}px`;
        pixel.style.top = `${row * cellSize}px`;
        pixel.style.width = `${cellSize + 1}px`;
        pixel.style.height = `${cellSize + 1}px`;
        pixels.push({
          el: pixel,
          distance: Math.hypot(column - (columns - 1) / 2, row - (rows - 1) / 2),
        });
      }
    }

    pixels.sort((a, b) => a.distance - b.distance);
    pixels.forEach(({ el }, index) => {
      el.style.transitionDelay = `${Math.min(720, index * 8)}ms`;
      pageIntro.append(el);
    });

    document.body.classList.add('page-intro-active');
    const rafId = requestAnimationFrame(() => pageIntro.classList.add('is-revealing'));
    const timer = window.setTimeout(() => {
      document.body.classList.remove('page-intro-active');
      setDone(true);
    }, 1380);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      document.body.classList.remove('page-intro-active');
    };
  }, [reducedMotion, done]);

  if (done) return null;
  return <div className="page-pixel-intro" id="page-pixel-intro" ref={containerRef} aria-hidden="true" />;
}
