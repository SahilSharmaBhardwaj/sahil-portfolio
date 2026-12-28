export interface RingSample {
  u: number;
  v: number;
  nu: number;
  nv: number;
}

export type Point2D = [number, number];
export type Point3D = [number, number, number];
export type ProjectFn = (x: number, y: number, z: number) => Point2D;

export interface TweenState {
  a: number;
  b: number;
  t0: number;
  dur: number;
}

export interface DisposerBag {
  add: (fn: (() => void) | undefined | null) => void;
  dispose: () => void;
}

export interface HairlineKernel {
  Cam: (azDeg: number, k: number, S: number) => unknown;
  clamp: (v: number, a: number, b: number) => number;
  facing: (C: unknown) => (q: RingSample) => boolean;
  fillet: (points: Point2D[], radii: number[], n?: number) => Point2D[];
  fit: (C: unknown, points: Point3D[], cx: number, cy: number) => void;
  poly: (points: Point2D[]) => string;
  proj: (C: unknown) => ProjectFn;
  rad: (deg: number) => number;
  rrect: (u0: number, v0: number, u1: number, v1: number, r: number, n?: number) => RingSample[];
  seg: (a: Point2D, b: Point2D) => string;
  tdone: (tw: TweenState, now: number) => boolean;
  tset: (tw: TweenState, to: number, now: number, delay?: number) => void;
  tval: (tw: TweenState, now: number) => number;
  tween: (v: number, dur?: number) => TweenState;
  disposer: () => DisposerBag;
  mk: (tag: string, attrs: Record<string, string | number>, parent?: Element) => SVGElement;
  place: (el: Element, point: Point2D) => void;
  pointer: (
    stage: Element,
    handlers: {
      move?: (pt: Point2D) => void;
      down?: (pt: Point2D) => void;
      leave?: () => void;
    },
  ) => () => void;
  reflect: (
    svg: SVGSVGElement,
    parent: Element,
    P: ProjectFn,
    front: (q: RingSample) => boolean,
    ring: RingSample[],
    z0: number,
    depth: number,
  ) => void;
  register: (
    stage: Element,
    tick: (dt: number, now: number) => boolean,
  ) => { wake: () => void; unregister: () => void };
  setReducedMotion: (on: boolean) => void;
}

export const HL: HairlineKernel;
