// BLUEPRINT 04 · "Triângulo de Kanizsa" — núcleo: tempos pela fala, layout dividido/tela cheia, palco branco/preto/azul.
// Regras: 30 fps · entradas 30 frames · saídas 15 frames (começa devagar, sai rápido).
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {WORDS} from './words.ts';
import {clamp01, ease, FPS, HAND, MONO, prog, rough, SANS, SERIF, Stroke, useT} from './lib.tsx';

export const W = 1080;
export const H = 1920;
export const HALF = 960;
export const OFF = 0.4; // a narração começa em 0,4 s
export const IN = 1.0; // 30 frames
export const OUT = 15 / FPS; // 15 frames
export const GLIDE = Easing.bezier(0.12, 0.85, 0.2, 1);
export const EXIT = Easing.bezier(0.6, 0, 0.9, 0.4); // começa devagar, sai rápido

// ───────── paleta ─────────
export const BG = '#F2F2F0';
export const INK = '#121212';
export const BLUE = '#1F5BFF';
export const DIM = 'rgba(18,18,18,0.5)';
export const LINE = 'rgba(18,18,18,0.07)';

// ───────── tempo pela fala ─────────
const norm = (s: string) => s.toLowerCase().replace(/[.,:;!?…]/g, '');
export const at = (word: string, nth = 0, edge: 's' | 'e' = 's') => {
  let k = -1;
  for (const w of WORDS) {
    if (norm(w.t) === norm(word)) {
      k++;
      if (k === nth) return w[edge] + OFF;
    }
  }
  throw new Error(`palavra não encontrada: ${word} #${nth}`);
};
export const VOICE_END = WORDS[WORDS.length - 1].e + OFF;

export const CUT = [
  0,
  at('ele') - 0.35, // S · ele não existe
  at('mas') - 0.1, // F · mesmo assim, enxerga
  at('isso') - 0.3, // S · olhos → cérebro
  at('ele', 2) - 0.1, // F · interpretar e completar
  at('esse', 2) - 0.1, // S · contorno ilusório / Kanizsa
  at('interessante') - 0.4, // F · não só desenhos
  at('princípios') - 0.45, // S · formas
  at('símbolos') - 0.2, // F · símbolos e logotipos
  at('pensa') - 0.3, // S · imagem que nem existe
  at('imagina') - 0.1, // F · sugerir sem mostrar
  at('doido') - 0.5, // S · o clone
];
export const DURATION = VOICE_END + 0.4;
export const FULL = [true, false, true, false, true, false, true, false, true, false, true, false];
export const BEATS = CUT.map((t0, i) => ({t0, t1: i + 1 < CUT.length ? CUT[i + 1] : DURATION, full: FULL[i]}));

/** 0 = dividida, 1 = tela cheia (transição de 30f) */
export const fullAt = (t: number) => {
  const b = BEATS.find((x) => t >= x.t0 && t < x.t1) ?? BEATS[BEATS.length - 1];
  return b.full ? 1 : 0;
};
/** o clone sai em 15f quando abre a tela cheia e entra em 30f quando volta */
export const cloneAt = (t: number) => 1 - fullAt(t);

// ───────── helpers ─────────
export const en = (t: number, t0: number, d = IN) => prog(t, t0, d, GLIDE);
export const slide = (t: number, t0: number, dx = 180): React.CSSProperties => {
  const p = en(t, t0);
  return {opacity: clamp01((t - t0) / 0.35), transform: `translateX(${(1 - p) * dx}px)`, filter: p < 0.97 ? `blur(${(1 - p) * 8}px)` : undefined};
};

/** palco 1080×1080 posicionado conforme o modo do quadro */
export const Stage: React.FC<{full: boolean; children: React.ReactNode; push?: number}> = ({full, children, push = 1}) => {
  const cy = full ? 860 : 470;
  const s = (full ? 1 : 0.7) * push;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1080, transformOrigin: '540px 540px', transform: `translateY(${cy - 540}px) scale(${s})`}}>
      {children}
    </div>
  );
};

/** traço que se desenha */
export const Pen: React.FC<{d: string; t0: number; dur?: number; w?: number; color?: string; o?: number; dash?: string}> = ({d, t0, dur = IN, w = 3, color = INK, o = 1, dash}) => {
  const t = useT();
  const p = prog(t, t0, dur, ease.pen);
  if (p <= 0) return null;
  if (dash) {
    return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeDasharray={dash} opacity={o} pathLength={1000} style={{clipPath: undefined}} strokeLinecap="round" mask={undefined} />;
  }
  return <Stroke d={d} p={p} w={w} o={o} color={color} double={false} />;
};

/** linha reta que cresce de A a B */
export const Grow: React.FC<{x1: number; y1: number; x2: number; y2: number; t0: number; dur?: number; w?: number; color?: string; dash?: string; o?: number}> = ({x1, y1, x2, y2, t0, dur = IN, w = 4, color = BLUE, dash, o = 1}) => {
  const t = useT();
  const p = en(t, t0, dur);
  if (p <= 0) return null;
  return <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={color} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" opacity={o} />;
};

/** texto técnico mono */
export const Tech: React.FC<{text: string; x: number; y: number; t0: number; size?: number; color?: string; align?: 'left' | 'center' | 'right'; weight?: number; keep?: boolean}> = ({text, x, y, t0, size = 24, color = DIM, align = 'left', keep}) => {
  const t = useT();
  if (!keep || t < t0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(${align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0'}, -50%)`, fontFamily: MONO, fontSize: size, letterSpacing: '0.14em', color, whiteSpace: 'nowrap'}}>
      <div style={slide(t, t0, 120)}>{text}</div>
    </div>
  );
};

/** título serifado, palavra a palavra da direita */
export const Title: React.FC<{text: string; x: number; y: number; t0: number; size?: number; color?: string; italic?: boolean; align?: 'left' | 'center'}> = ({text, x, y, t0, size = 110, color = INK, italic, align = 'center'}) => {
  const t = useT();
  if (t < t0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(${align === 'center' ? '-50%' : '0'}, -50%)`, fontFamily: SERIF, fontStyle: italic ? 'italic' : 'normal', fontSize: size, lineHeight: 1, color, whiteSpace: 'nowrap', letterSpacing: '-0.01em'}}>
      {text.split(' ').map((w, i) => (
        <span key={i} style={{display: 'inline-block', margin: '0 0.12em', ...slide(t, t0 + i * (2 / FPS), 240)}}>{w}</span>
      ))}
    </div>
  );
};

// ───────── Pac-Man de Kanizsa ─────────
export const pacPath = (cx: number, cy: number, r: number, dirDeg: number, mouthDeg = 60) => {
  const a1 = ((dirDeg + mouthDeg / 2) * Math.PI) / 180;
  const a2 = ((dirDeg - mouthDeg / 2) * Math.PI) / 180;
  return `M${cx},${cy} L${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} A${r},${r} 0 1 1 ${cx + r * Math.cos(a2)},${cy + r * Math.sin(a2)} Z`;
};
export const triVerts = (cx: number, cy: number, R: number, rot = -90): [number, number][] =>
  [0, 120, 240].map((d) => [cx + R * Math.cos(((rot + d) * Math.PI) / 180), cy + R * Math.sin(((rot + d) * Math.PI) / 180)]);

/** um disco com "boca" voltada para o centro; p = entrada 0→1 */
export const Pac: React.FC<{x: number; y: number; r: number; dir: number; p: number; mouth?: number; color?: string}> = ({x, y, r, dir, p, mouth = 60, color = INK}) => {
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -40}) translate(${-x} ${-y})`} opacity={clamp01(p * 1.6)}>
      <path d={pacPath(x, y, r, dir, mouth)} fill={color} />
    </g>
  );
};

/** triângulo de Kanizsa completo (3 discos + triângulo de contorno invertido) */
export const Kanizsa: React.FC<{cx?: number; cy?: number; R?: number; r?: number; p?: [number, number, number]; outline?: number; glow?: number; color?: string}> = ({cx = 540, cy = 560, R = 330, r = 95, p = [1, 1, 1], outline = 1, glow = 0, color = INK}) => {
  const v = triVerts(cx, cy, R, -90);
  const inv = triVerts(cx, cy - 20, R * 0.78, 90);
  const gap = 0; // fração de cada lado do triângulo invertido escondida atrás do triângulo ilusório
  return (
    <svg width={1080} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {/* o contorno é recortado onde o triângulo ilusório "passa por cima" — sem desenhar nada */}
      <defs>
        <clipPath id={`occ${cx}${cy}${R}`}>
          <path clipRule="evenodd" d={`M-2000,-2000 H3000 V3000 H-2000 Z M${v[0][0]},${v[0][1]} L${v[1][0]},${v[1][1]} L${v[2][0]},${v[2][1]} Z`} />
        </clipPath>
      </defs>
      <g clipPath={`url(#occ${cx}${cy}${R})`}>
      {outline > 0 &&
        inv.map((a, i) => {
          const b = inv[(i + 1) % 3];
          const c = inv[(i + 2) % 3];
          const k = (1 - gap) / 2 * outline;
          return (
            <path key={i} d={`M${a[0] + (b[0] - a[0]) * k},${a[1] + (b[1] - a[1]) * k} L${a[0]},${a[1]} L${a[0] + (c[0] - a[0]) * k},${a[1] + (c[1] - a[1]) * k}`} fill="none" stroke={color} strokeWidth={9} strokeLinejoin="miter" />
          );
        })}
      </g>
      {/* o triângulo "que não existe": um branco um pouco mais forte que o fundo */}
      {v.map(([x, y], i) => (
        <Pac key={i} x={x} y={y} r={r} dir={(Math.atan2(cy - y, cx - x) * 180) / Math.PI} p={p[i]} color={color} />
      ))}
    </svg>
  );
};

// ───────── palco ─────────
export const Fundo: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: BG}}>
    <AbsoluteFill style={{background: `radial-gradient(70% 40% at ${50 + Math.sin(t * 0.35) * 14}% ${30 + Math.cos(t * 0.27) * 6}%, rgba(255,255,255,0.9), rgba(255,255,255,0) 70%)`}} />
    <AbsoluteFill style={{background: `radial-gradient(50% 30% at ${80 + Math.cos(t * 0.3) * 8}% ${8 + Math.sin(t * 0.4) * 4}%, rgba(31,91,255,0.06), transparent 70%)`}} />
  </AbsoluteFill>
);

export const Grade: React.FC<{t: number; h: number}> = ({t, h}) => {
  const intro = prog(t, 0, 1.2);
  const S = 54;
  const cols = Array.from({length: Math.floor(W / S) + 1}, (_, i) => i * S);
  const rows = Array.from({length: Math.floor(H / S) + 1}, (_, i) => i * S);
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><clipPath id="painel"><rect x={0} y={0} width={W} height={h} /></clipPath></defs>
      <g clipPath="url(#painel)">
        {cols.map((x, i) => <line key={`c${i}`} x1={x} y1={0} x2={x} y2={H * intro} stroke={INK} strokeWidth={i % 5 === 0 ? 1.2 : 0.8} opacity={i % 5 === 0 ? 0.07 : 0.035} />)}
        {rows.map((y, i) => <line key={`r${i}`} x1={0} y1={y} x2={W * intro} y2={y} stroke={INK} strokeWidth={i % 5 === 0 ? 1.2 : 0.8} opacity={i % 5 === 0 ? 0.07 : 0.035} />)}
        {rows.map((y, i) => (
          <g key={`t${i}`} opacity={0.35 * intro}>
            <line x1={0} y1={y} x2={i % 5 === 0 ? 24 : 10} y2={y} stroke={INK} strokeWidth={1.4} />
                      </g>
        ))}
      </g>
    </svg>
  );
};

export const Carimbo: React.FC<{t: number; n: string; titulo: string}> = ({t, n, titulo}) => (
  <div style={{position: 'absolute', left: 64, top: 150, right: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: MONO, fontSize: 20, letterSpacing: '0.16em', color: DIM, opacity: prog(t, 0.2, 0.8)}}>
    <span><span style={{color: BLUE}}>PLANTA 04</span> · PERCEPÇÃO</span>
    <span>{n} · {titulo}</span>
  </div>
);

export const Grao: React.FC<{frame: number}> = ({frame}) => (
  <AbsoluteFill style={{mixBlendMode: 'multiply', opacity: 0.08, pointerEvents: 'none'}}>
    <svg width={W} height={H}>
      <filter id="grao"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 97} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width={W} height={H} filter="url(#grao)" />
    </svg>
  </AbsoluteFill>
);

// ───────── legenda: a fala inteira ─────────
const KEY = /tri[âa]ngulo|c[ée]rebro|kanizsa|contorno|ilus[óo]rio|design|clone|heygen|existe|completar|sugerir/i;
type Chunk = {a: number; b: number};
export const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let a = 0;
  let len = 0;
  WORDS.forEach((w, i) => {
    len += w.t.length + 1;
    const end = /[.?!:…]$/.test(w.t);
    const comma = /,$/.test(w.t);
    if (end || (comma && len > 16) || len > 30 || i === WORDS.length - 1) {
      out.push({a, b: i});
      a = i + 1;
      len = 0;
    }
  });
  return out;
})();
export const Legenda: React.FC<{t: number; y: number}> = ({t, y}) => {
  const k = CHUNKS.findIndex((c, i) => t >= WORDS[c.a].s + OFF - 0.08 && t < (i + 1 < CHUNKS.length ? WORDS[CHUNKS[i + 1].a].s + OFF - 0.08 : VOICE_END + 0.5));
  if (k < 0) return null;
  const c = CHUNKS[k];
  const next = k + 1 < CHUNKS.length ? WORDS[CHUNKS[k + 1].a].s + OFF - 0.08 : VOICE_END + 0.5;
  const q = EXIT(clamp01((t - (next - 6 / FPS)) / (6 / FPS)));
  const idx = Array.from({length: c.b - c.a + 1}, (_, i) => c.a + i);
  const text = idx.map((i) => WORDS[i].t).join(' ');
  const size = text.length <= 16 ? 88 : text.length <= 24 ? 78 : 68;
  let br = -1;
  if (text.length > 22 && idx.length > 2) {
    let best = 1e9;
    let acc = 0;
    idx.forEach((i, j) => {
      acc += WORDS[i].t.length + 1;
      const d = Math.abs(acc - text.length / 2);
      if (j < idx.length - 1 && j > 0 && d < best) {
        best = d;
        br = i;
      }
    });
  }
  const word = (i: number) => {
    const p = GLIDE(clamp01((t - (WORDS[i].s + OFF) + 0.04) / 0.5));
    return (
      <span key={i} style={{display: 'inline-block', margin: '0 0.12em', opacity: Math.min(1, p * 2.2), transform: `translateX(${(1 - p) * 90}px)`, filter: p < 0.9 ? `blur(${(1 - p) * 8}px)` : undefined, color: KEY.test(WORDS[i].t) ? BLUE : INK, fontStyle: KEY.test(WORDS[i].t) ? 'italic' : 'normal'}}>
        {WORDS[i].t}
      </span>
    );
  };
  const l1 = br < 0 ? idx : idx.filter((i) => i <= br);
  const l2 = br < 0 ? [] : idx.filter((i) => i > br);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, transform: `translateY(-50%) translateX(${-q * 60}px)`, textAlign: 'center', fontFamily: SERIF, fontSize: size, lineHeight: 1.04, color: INK, whiteSpace: 'nowrap', opacity: 1 - q, textShadow: '0 0 24px rgba(242,242,240,1), 0 0 10px rgba(242,242,240,1)'}}>
      <div>{l1.map(word)}</div>
      {l2.length > 0 && <div>{l2.map(word)}</div>}
    </div>
  );
};

export {SANS, SERIF, MONO, HAND, rough, prog, ease, clamp01, useT, FPS};
