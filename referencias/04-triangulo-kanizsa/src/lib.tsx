import React from 'react';
import {Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {loadFont as loadSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadSans} from '@remotion/google-fonts/InstrumentSans';
import {loadFont as loadHand} from '@remotion/google-fonts/Caveat';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
export const FPS = 30;

export const SERIF = loadSerif('normal', {weights: ['400'], subsets: ['latin', 'latin-ext']}).fontFamily;
loadSerif('italic', {weights: ['400'], subsets: ['latin', 'latin-ext']});
export const SANS = loadSans('normal', {weights: ['400', '500', '700'], subsets: ['latin', 'latin-ext']}).fontFamily;
export const HAND = loadHand('normal', {weights: ['500', '700'], subsets: ['latin', 'latin-ext']}).fontFamily;
export const MONO = loadMono('normal', {weights: ['400'], subsets: ['latin', 'latin-ext']}).fontFamily;

export const INK = '#F4F7FF';
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const useT = () => useCurrentFrame() / FPS;

export const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.55, 0, 1, 0.45),
  pen: Easing.bezier(0.45, 0.05, 0.3, 1),
};

/** progresso 0→1 entre t0 e t0+dur */
export const prog = (t: number, t0: number, dur: number, e: (x: number) => number = ease.out) =>
  e(clamp01((t - t0) / dur));

/** aparece em tIn, some em tOut (entrada/saída suaves) */
export const life = (t: number, tIn: number, tOut = 1e9, inDur = 0.45, outDur = 0.35) =>
  prog(t, tIn, inDur) * (1 - prog(t, tOut, outDur, ease.in));

// ───────── traço à mão (rough) ─────────
type Pt = [number, number];

const catmull = (pts: Pt[]) => {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
};

const jit = (seed: string, i: number, a: number) => (random(`${seed}-${i}`) - 0.5) * 2 * a;

export const rough = {
  line(x1: number, y1: number, x2: number, y2: number, seed: string, j = 2.2): string {
    const n = Math.max(3, Math.round(Math.hypot(x2 - x1, y2 - y1) / 60));
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = -(y2 - y1) / len;
    const ny = (x2 - x1) / len;
    const bow = jit(seed, 99, j * 1.6);
    const pts: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const b = Math.sin(u * Math.PI) * bow + jit(seed, i, j * 0.5);
      pts.push([x1 + (x2 - x1) * u + nx * b, y1 + (y2 - y1) * u + ny * b]);
    }
    return catmull(pts);
  },
  ellipse(cx: number, cy: number, rx: number, ry: number, seed: string, j = 0.05): string {
    const n = 26;
    const a0 = random(seed + 'a') * Math.PI * 2;
    const over = 1.12 + random(seed + 'o') * 0.1;
    const pts: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const a = a0 + (i / n) * Math.PI * 2 * over;
      const k = 1 + jit(seed, i, j) + (i / n) * 0.06;
      pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    return catmull(pts);
  },
  rect(x: number, y: number, w: number, h: number, seed: string, j = 2.5): string {
    const o = 10;
    return [
      rough.line(x - o, y, x + w + o * 0.5, y + jit(seed, 1, 3), seed + 't', j),
      rough.line(x + w, y - o * 0.6, x + w + jit(seed, 2, 3), y + h + o, seed + 'r', j),
      rough.line(x + w + o * 0.4, y + h, x - o, y + h + jit(seed, 3, 3), seed + 'b', j),
      rough.line(x, y + h + o * 0.5, x + jit(seed, 4, 3), y - o, seed + 'l', j),
    ].join(' ');
  },
  arrow(x1: number, y1: number, x2: number, y2: number, seed: string, bend = 0.25): string {
    const mx = (x1 + x2) / 2 - (y2 - y1) * bend;
    const my = (y1 + y2) / 2 + (x2 - x1) * bend;
    const pts: Pt[] = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      pts.push([
        (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2 + jit(seed, i, 1.2),
        (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2 + jit(seed, i + 20, 1.2),
      ]);
    }
    const a = Math.atan2(y2 - pts[7][1], x2 - pts[7][0]);
    const hl = 22;
    const h1: Pt = [x2 - Math.cos(a - 0.5) * hl, y2 - Math.sin(a - 0.5) * hl];
    const h2: Pt = [x2 - Math.cos(a + 0.5) * hl, y2 - Math.sin(a + 0.5) * hl];
    return `${catmull(pts)} M${h1[0]},${h1[1]} L${x2},${y2} L${h2[0]},${h2[1]}`;
  },
  x(cx: number, cy: number, s: number, seed: string): string {
    const r = (random(seed) - 0.5) * 0.3;
    const c = Math.cos(r) * s;
    const sn = Math.sin(r) * s;
    return `${rough.line(cx - c, cy - sn - s * 0.15, cx + c, cy + sn + s * 0.1, seed + 'a', 1.5)} ${rough.line(
      cx + c * 0.9, cy - s, cx - c, cy + s * 0.9, seed + 'b', 1.5)}`;
  },
  check(x: number, y: number, s: number, seed: string): string {
    return catmull([
      [x, y],
      [x + s * 0.35 + jit(seed, 1, 2), y + s * 0.4],
      [x + s * 1.1, y - s * 0.7 + jit(seed, 2, 3)],
    ]);
  },
  zigzag(x: number, y: number, w: number, h: number, seed: string): string {
    const pts: Pt[] = [];
    const n = 9;
    for (let i = 0; i <= n; i++) {
      pts.push([x + (w * i) / n + jit(seed, i, 6), i % 2 ? y + h + jit(seed, i + 30, 6) : y + jit(seed, i + 60, 6)]);
    }
    return catmull(pts);
  },
  wave(x: number, y: number, w: number, seed: string, amp = 6): string {
    const pts: Pt[] = [];
    const n = 12;
    for (let i = 0; i <= n; i++) pts.push([x + (w * i) / n, y + Math.sin(i * 1.3 + random(seed) * 3) * amp + jit(seed, i, 1.5)]);
    return catmull(pts);
  },
  star(cx: number, cy: number, r: number, seed: string): string {
    const pts: Pt[] = [];
    for (let i = 0; i <= 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2 * 1.02) / 10;
      const rr = (i % 2 ? r * 0.42 : r) * (1 + jit(seed, i, 0.08));
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    return pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  },
};

/** traço que se desenha: progresso p 0→1, com segunda passada leve (caneta de verdade) */
export const Stroke: React.FC<{
  d: string;
  p: number;
  w?: number;
  o?: number;
  color?: string;
  double?: boolean;
}> = ({d, p, w = 3, o = 1, color = INK, double = true}) => {
  if (p <= 0) return null;
  return (
    <g opacity={o}>
      <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="1 1" strokeDashoffset={1 - p} />
      {double && (
        <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={w * 0.45} strokeLinecap="round" opacity={0.45}
          strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p * 1.15 - 0.15)} transform="translate(1.6,-1.2)" />
      )}
    </g>
  );
};

/** caneta: desenha d entre t0 e t0+dur */
export const Draw: React.FC<{d: string; t0: number; dur: number; w?: number; o?: number; out?: number; double?: boolean}> = ({
  d, t0, dur, w, o = 1, out, double,
}) => {
  const t = useT();
  const p = prog(t, t0, dur, ease.pen);
  const fade = out === undefined ? 1 : 1 - prog(t, out, 0.3, ease.in);
  return <Stroke d={d} p={p} w={w} o={o * fade} double={double} />;
};

/** letra cursiva sendo escrita (revela da esquerda para a direita) */
export const Hand: React.FC<{
  text: string;
  x: number;
  y: number;
  t0: number;
  dur: number;
  size?: number;
  rot?: number;
  out?: number;
  align?: 'left' | 'center';
  weight?: number;
  o?: number;
}> = ({text, x, y, t0, dur, size = 58, rot = -3, out, align = 'left', weight = 500, o = 0.95}) => {
  const t = useT();
  const p = clamp01((t - t0) / dur);
  if (p <= 0) return null;
  // velocidade irregular de quem escreve
  const wob = p < 1 ? p + Math.sin(p * 23) * 0.012 : 1;
  const fade = out === undefined ? 1 : 1 - prog(t, out, 0.35, ease.in);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(${align === 'center' ? '-50%' : '0'}, -50%) rotate(${rot}deg)`,
        transformOrigin: align === 'center' ? '50% 50%' : '0% 50%',
        fontFamily: HAND,
        fontWeight: weight,
        fontSize: size,
        color: INK,
        whiteSpace: 'nowrap',
        opacity: o * fade,
        clipPath: `inset(-30% ${(1 - clamp01(wob)) * 100}% -30% -5%)`,
        textShadow: '0 0 14px rgba(255,255,255,0.18)',
        filter: `blur(${(1 - fade) * 6}px)`,
      }}
    >
      {text}
    </div>
  );
};

/** rótulo técnico (sans pequena, espaçada) */
export const Label: React.FC<{text: string; x: number; y: number; t0: number; out?: number; size?: number; align?: 'left' | 'center'}> = ({
  text, x, y, t0, out, size = 30, align = 'center',
}) => {
  const t = useT();
  const l = life(t, t0, out ?? 1e9, 0.5, 0.3);
  if (l <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(${align === 'center' ? '-50%' : '0'}, -50%) translateX(${(1 - l) * 60}px)`,
        fontFamily: SANS,
        fontWeight: 500,
        fontSize: size,
        letterSpacing: '0.22em',
        color: INK,
        opacity: l * 0.9,
        filter: `blur(${(1 - l) * 6}px)`,
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  );
};

export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export {interpolate};
