import { useEffect, useRef } from 'react';
import { HL } from '../lib/hairlineKernel.js';

interface HairlineDraftingLayersProps {
  paused: boolean;
}

const N = 5;
const W = 82;
const H = 56;
const G = 16;
const TK = 1.6;
const REST = -10;
const BACK = -20;
const FWD = 14;
const LIFT = 14;
const STAGGER_MS = 45;
const LABELS = ['01 · wire', '02 · flow', '03 · system', '04 · ui', '05 · ship'] as const;

export function HairlineDraftingLayers({ paused }: HairlineDraftingLayersProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const readRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    HL.setReducedMotion(paused);
  }, [paused]);

  useEffect(() => {
    const stage = stageRef.current;
    const svg = svgRef.current;
    const read = readRef.current;
    if (!stage || !svg || !read) return;

    const {
      Cam,
      clamp,
      facing,
      fillet,
      fit,
      poly,
      proj,
      rad,
      rrect,
      seg,
      tdone,
      tset,
      tval,
      tween,
      disposer,
      mk,
      place,
      pointer,
      reflect,
      register,
    } = HL;

    const bag = disposer();
    const shape = fillet(
      [
        [0, 0],
        [W, 0],
        [W, H],
        [0, H],
      ],
      [4, 4, 4, 4],
    );

    const pose = (P: ReturnType<typeof proj>, i: number, th: number, lift: number) => {
      const yb = i * G;
      const s = Math.sin(rad(th));
      const c = Math.cos(rad(th));
      const w = (u: number, v: number) => P(u, yb + v * s, v * c + lift);
      const wb = (u: number, v: number) => P(u, yb + v * s - TK * c, v * c + TK * s + lift);

      return {
        back: poly(shape.map((p) => wb(p[0], p[1]))),
        face: poly(shape.map((p) => w(p[0], p[1]))),
        head: seg(w(8, H - 15), w(W - 8, H - 15)),
        rules: [
          seg(w(8, H - 24), w(W * 0.62, H - 24)),
          seg(w(8, H - 32), w(W * 0.82, H - 32)),
          seg(w(8, H - 40), w(W * 0.48, H - 40)),
        ].join(''),
        dots: [w(11, H - 9), w(17, H - 9)] as const,
      };
    };

    const C = Cam(45, 0.5, 1.72);
    fit(
      C,
      [
        [-6, -12, 0],
        [W + 6, (N - 1) * G + 14, -6],
        [W + 6, -12, 0],
        [-6, (N - 1) * G + 14, 0],
        [-6, -12, H + LIFT],
        [W + 6, (N - 1) * G + 14, H + LIFT],
      ],
      200,
      166,
    );

    const P = proj(C);
    const front = facing(C);
    const floorRing = rrect(0, 0, W, (N - 1) * G, 4, 6);

    const g = mk('g', {}, svg);
    reflect(svg, g, P, front, floorRing, 0, 12);

    const layers = Array.from({ length: N }, (_, i) => {
      const grp = mk('g', {}, g);
      const back = mk('path', { class: 'lo' }, grp);
      const face = mk('path', { class: i === N - 1 ? 'sil hi' : 'sil' }, grp);
      const head = mk('path', { class: 'nf' }, grp);
      const rules = mk('path', { class: 'nf lo' }, grp);
      const dots = [
        mk('circle', { r: 1.25, class: i === N - 1 ? 'dot' : 'dot m' }, grp),
        mk('circle', { r: 1.25, class: 'dot off' }, grp),
      ];
      return { back, face, head, rules, dots, a: tween(REST), z: tween(0) };
    });

    const top = (i: number) => P(W / 2, i * G + H * Math.sin(rad(REST)), H * Math.cos(rad(REST)));
    const c0 = top(0);
    const c1 = top(1);
    const d: [number, number] = [c1[0] - c0[0], c1[1] - c0[1]];
    const px0 = P(0, 0, 0);
    const px1 = P(1, 0, 0);
    const ex: [number, number] = [px1[0] - px0[0], px1[1] - px0[1]];
    const HALF = W / 2 + 8;
    const det = d[0] * ex[1] - d[1] * ex[0];

    const hit = ([x, y]: [number, number]) => {
      const qx = x - c0[0];
      const qy = y - c0[1];
      const s = (qx * ex[1] - qy * ex[0]) / det;
      const r = (d[0] * qy - d[1] * qx) / det;
      if (Math.abs(r) > HALF || s < -0.6 || s > N - 0.3) return -1;
      return clamp(Math.round(s), 0, N - 1);
    };

    const draw = (i: number, th: number, lift: number) => {
      const q = pose(P, i, th, lift);
      const l = layers[i];
      l.back.setAttribute('d', q.back);
      l.face.setAttribute('d', q.face);
      l.head.setAttribute('d', q.head);
      l.rules.setAttribute('d', q.rules);
      place(l.dots[0], q.dots[0]);
      place(l.dots[1], q.dots[1]);
    };

    let active = -1;
    let wake = () => {};

    const choose = (a: number, now: number) => {
      if (a === active) return;
      active = a;
      for (let i = 0; i < N; i += 1) {
        const targetA = a < 0 ? REST : i === a ? 0 : i < a ? BACK : FWD;
        const targetZ = a < 0 ? 0 : i === a ? LIFT : 0;
        const delay = a < 0 ? 0 : Math.abs(i - a) * STAGGER_MS;
        tset(layers[i].a, targetA, now, delay);
        tset(layers[i].z, targetZ, now, delay);
        const isHi = a < 0 ? i === N - 1 : i === a;
        layers[i].face.classList.toggle('hi', isHi);
        layers[i].dots[0].setAttribute('class', isHi ? 'dot' : 'dot m');
      }
      read.textContent = a < 0 ? 'rest' : LABELS[a];
      wake();
    };

    for (let i = 0; i < N; i += 1) draw(i, REST, 0);
    read.textContent = 'rest';

    bag.add(
      pointer(stage, {
        move: (pt) => choose(hit(pt), performance.now()),
        down: (pt) => choose(hit(pt), performance.now()),
        leave: () => choose(-1, performance.now()),
      }),
    );

    const loop = register(stage, (_dt, now) => {
      let moving = false;
      for (let i = 0; i < N; i += 1) {
        const l = layers[i];
        draw(i, tval(l.a, now), tval(l.z, now));
        if (!tdone(l.a, now) || !tdone(l.z, now)) moving = true;
      }
      return moving;
    });
    wake = loop.wake;
    bag.add(loop.unregister);

    return () => {
      bag.dispose();
      svg.replaceChildren();
    };
  }, []);

  return (
    <div className="hero-hairline-stage" ref={stageRef} aria-label="Interactive isometric UI layers diagram">
      <div className="hero-hairline-meta">
        <span>Drafting layers</span>
        <span className="hero-hairline-read" ref={readRef}>
          rest
        </span>
      </div>
      <svg className="hero-hairline-svg" ref={svgRef} viewBox="0 0 400 320" role="img" aria-hidden="true" />
      <p className="hero-hairline-caption">Hover or tap a layer to inspect the stack</p>
    </div>
  );
}
