import { useEffect, useRef } from 'react';

interface Spark {
  x: number;
  y: number;
  angle: number;
  t: number;
}

const SPARK_COLOR = '#6989ff';
const SPARK_SIZE = 12;
const SPARK_RADIUS = 22;
const SPARK_COUNT = 10;
const DURATION = 500;
const EXTRA_SCALE = 1.2;

const easeOut = (t: number) => t * (2 - t);

interface ClickSparkProps {
  isMotionPaused: () => boolean;
}

export function ClickSpark({ isMotionPaused }: ClickSparkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(isMotionPaused);
  pausedRef.current = isMotionPaused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let sparks: Spark[] = [];
    let animId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (pausedRef.current()) {
        sparks = [];
        animId = requestAnimationFrame(draw);
        return;
      }

      sparks = sparks.filter((s) => {
        const elapsed = now - s.t;
        if (elapsed >= DURATION) return false;

        const progress = elapsed / DURATION;
        const eased = easeOut(progress);
        const dist = eased * SPARK_RADIUS * EXTRA_SCALE;
        const len = SPARK_SIZE * (1 - eased);

        const x1 = s.x + dist * Math.cos(s.angle);
        const y1 = s.y + dist * Math.sin(s.angle);
        const x2 = s.x + (dist + len) * Math.cos(s.angle);
        const y2 = s.y + (dist + len) * Math.sin(s.angle);

        ctx.globalAlpha = Math.max(0, 1 - eased);
        ctx.strokeStyle = SPARK_COLOR;
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        return true;
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);

    const handleClick = (e: MouseEvent) => {
      if (pausedRef.current()) return;
      const now = performance.now();
      for (let i = 0; i < SPARK_COUNT; i += 1) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          angle: (2 * Math.PI * i) / SPARK_COUNT,
          t: now,
        });
      }
    };
    document.addEventListener('click', handleClick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="click-spark-canvas"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 99999,
        userSelect: 'none',
      }}
    />
  );
}
