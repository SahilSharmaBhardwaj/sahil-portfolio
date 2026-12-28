import { useEffect, useRef } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { SITE } from '../data/portfolio';
import { HairlineDraftingLayers } from './HairlineDraftingLayers';

interface HeroProps {
  isMotionPaused: () => boolean;
  paused: boolean;
}

interface Dot {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

export function Hero({ isMotionPaused, paused }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(isMotionPaused);
  pausedRef.current = isMotionPaused;

  useEffect(() => {
    const hero = heroRef.current;
    const dotGrid = gridRef.current;
    const dotCanvas = canvasRef.current;
    if (!hero || !dotGrid || !dotCanvas || !window.matchMedia('(pointer: fine)').matches) return;

    const dotContext = dotCanvas.getContext('2d');
    if (!dotContext) return;

    const dotSettings = {
      size: 5,
      gap: 25,
      proximity: 145,
      shockRadius: 230,
      shockStrength: 4.5,
      resistance: 0.88,
    };
    const dotPointer = { x: -999, y: -999, vx: 0, vy: 0, lastX: 0, lastY: 0, lastTime: 0 };
    let dots: Dot[] = [];
    let dotFrame = 0;
    let dotWidth = 0;
    let dotHeight = 0;
    let disposed = false;

    const buildDotGrid = () => {
      const bounds = dotGrid.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      dotWidth = bounds.width;
      dotHeight = bounds.height;
      dotCanvas.width = Math.round(dotWidth * dpr);
      dotCanvas.height = Math.round(dotHeight * dpr);
      dotContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cell = dotSettings.size + dotSettings.gap;
      const columns = Math.floor((dotWidth + dotSettings.gap) / cell);
      const rows = Math.floor((dotHeight + dotSettings.gap) / cell);
      const startX = (dotWidth - (columns * cell - dotSettings.gap)) / 2 + dotSettings.size / 2;
      const startY = (dotHeight - (rows * cell - dotSettings.gap)) / 2 + dotSettings.size / 2;
      dots = [];
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          dots.push({ x: startX + column * cell, y: startY + row * cell, ox: 0, oy: 0, vx: 0, vy: 0 });
        }
      }
    };

    const animateDotGrid = () => {
      if (disposed) return;
      dotFrame = 0;
      dotContext.clearRect(0, 0, dotWidth, dotHeight);
      const paused = pausedRef.current();
      const radiusSquared = dotSettings.proximity * dotSettings.proximity;
      dots.forEach((dot) => {
        if (!paused) {
          dot.vx *= dotSettings.resistance;
          dot.vy *= dotSettings.resistance;
          dot.ox += dot.vx;
          dot.oy += dot.vy;
          dot.ox *= 0.93;
          dot.oy *= 0.93;
        } else {
          dot.ox = 0;
          dot.oy = 0;
          dot.vx = 0;
          dot.vy = 0;
        }
        const dx = dot.x - dotPointer.x;
        const dy = dot.y - dotPointer.y;
        const distSq = dx * dx + dy * dy;
        const influence =
          !paused && distSq < radiusSquared ? 1 - Math.sqrt(distSq) / dotSettings.proximity : 0;
        const red = Math.round(222 + (49 - 222) * influence);
        const green = Math.round(223 + (93 - 223) * influence);
        const blue = Math.round(229 + (244 - 229) * influence);
        dotContext.beginPath();
        dotContext.fillStyle = `rgb(${red},${green},${blue})`;
        dotContext.arc(dot.x + dot.ox, dot.y + dot.oy, dotSettings.size / 2 + influence * 1.2, 0, Math.PI * 2);
        dotContext.fill();
      });
      if (!paused || dots.some((d) => Math.abs(d.ox) > 0.1 || Math.abs(d.oy) > 0.1)) {
        dotFrame = requestAnimationFrame(animateDotGrid);
      }
    };

    const kickDots = (centerX: number, centerY: number) => {
      if (pausedRef.current()) return;
      dots.forEach((dot) => {
        const distance = Math.hypot(dot.x - centerX, dot.y - centerY);
        if (distance >= dotSettings.shockRadius) return;
        const falloff = 1 - distance / dotSettings.shockRadius;
        const angle = Math.atan2(dot.y - centerY, dot.x - centerX);
        dot.vx += Math.cos(angle) * falloff * dotSettings.shockStrength;
        dot.vy += Math.sin(angle) * falloff * dotSettings.shockStrength;
      });
      if (!dotFrame) dotFrame = requestAnimationFrame(animateDotGrid);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || pausedRef.current()) return;
      const bounds = dotCanvas.getBoundingClientRect();
      const now = performance.now();
      const elapsed = Math.max(16, now - dotPointer.lastTime);
      dotPointer.x = event.clientX - bounds.left;
      dotPointer.y = event.clientY - bounds.top;
      dotPointer.vx = ((dotPointer.x - dotPointer.lastX) / elapsed) * 16;
      dotPointer.vy = ((dotPointer.y - dotPointer.lastY) / elapsed) * 16;
      dotPointer.lastX = dotPointer.x;
      dotPointer.lastY = dotPointer.y;
      dotPointer.lastTime = now;
      dots.forEach((dot) => {
        if (
          Math.hypot(dot.x - dotPointer.x, dot.y - dotPointer.y) < dotSettings.proximity &&
          Math.hypot(dotPointer.vx, dotPointer.vy) > 2
        ) {
          dot.vx += (dot.x - dotPointer.x) * 0.012 + dotPointer.vx * 0.08;
          dot.vy += (dot.y - dotPointer.y) * 0.012 + dotPointer.vy * 0.08;
        }
      });
      if (!dotFrame) dotFrame = requestAnimationFrame(animateDotGrid);
    };

    const onPointerLeave = () => {
      dotPointer.x = -999;
      dotPointer.y = -999;
    };

    const onClick = (event: MouseEvent) => {
      const bounds = dotCanvas.getBoundingClientRect();
      kickDots(event.clientX - bounds.left, event.clientY - bounds.top);
    };

    buildDotGrid();
    animateDotGrid();
    const observer = new ResizeObserver(buildDotGrid);
    observer.observe(dotGrid);
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave);
    hero.addEventListener('click', onClick);

    return () => {
      disposed = true;
      if (dotFrame) cancelAnimationFrame(dotFrame);
      observer.disconnect();
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      hero.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <section className="hero wrap" id="home" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero-dot-grid" id="hero-dot-grid" ref={gridRef} aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      <div className="hero-topline">
        <p className="eyebrow">UX / UI DESIGNER</p>
        <Badge variant="blue" label="Open to design opportunities" />
      </div>
      <div className="hero-main">
        <div className="hero-copy-col">
          <h1 id="hero-title">
            <span>Design that</span>
            <em>
              makes sense<span className="accent-period">.</span>
            </em>
          </h1>
          <div className="hero-intro">
            <p>
              I’m Sahil, a UX/UI designer with a background in development. I work through complex problems to make
              digital experiences clearer and take ownership from the first question to the final detail.
            </p>
            <div className="hero-actions">
              <Button
                variant="primary"
                size="lg"
                href="#work"
                label="View selected work"
                endContent={<span aria-hidden="true">↓</span>}
              />
              <a className="text-link" href="#about">
                About me <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
        <HairlineDraftingLayers paused={paused} />
      </div>
      <div className="hero-bottom">
        <p>
          <span>CURRENTLY</span> {SITE.role}
        </p>
        <p className="hero-location">Based in {SITE.location}</p>
        <p className="hero-practice">Research / Product thinking / UI design</p>
      </div>
    </section>
  );
}
