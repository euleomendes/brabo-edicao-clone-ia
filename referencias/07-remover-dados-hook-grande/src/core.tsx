// REMOVER DADOS · núcleo: tempos pela fala, layout dividido/tela cheia, palco papel/tinta/verde.
// Regras: 30 fps · entradas 30 frames · saídas 15 frames (começa devagar, sai rápido).
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {WORDS} from './words.ts';
import {clamp01, ease, FPS, prog, SANS, SERIF, useT} from './lib.tsx';

export const HEAVY = loadAnton('normal', {weights: ['400'], subsets: ['latin', 'latin-ext']}).fontFamily;

export const W = 1080;
export const H = 1920;
export const HALF = 960;
export const OFF = 0; // áudio e imagem vêm do mesmo vídeo gravado: sem atraso
export const IN = 1.0;
export const OUT = 15 / FPS;
export const GLIDE = Easing.bezier(0.12, 0.85, 0.2, 1);
export const EXIT = Easing.bezier(0.6, 0, 0.9, 0.4);

// ───────── paleta: fundo, tinta e UM acento ─────────
export const BG = '#F4F3EF';
export const INK = '#111111';
export const ACC = '#0E9F5B';
export const DIM = 'rgba(17,17,17,0.45)';
export const SOFT = 'rgba(17,17,17,0.12)';

// ───────── tempo pela fala ─────────
/** início (ou fim) da palavra de índice i em words.ts */
export const w = (i: number, edge: 's' | 'e' = 's') => WORDS[i][edge] + OFF;
export const VOICE_END = WORDS[WORDS.length - 1].e + OFF;

export const CUT = [
  0, //            S · HOOK: nome / telefone / endereço expostos em sites
  w(15) - 0.1, //  F · "a IA pode ajudar a tirar essas informações de lá"
  w(27) - 0.1, //  S · "ferramenta gratuita chamada remove-your-data"
  w(33) - 0.1, //  F · "funciona com agentes de IA como Claude Code e Codex"
  w(50) - 0.1, //  S · "você informa quais dados… encontra sites"
  w(67) - 0.1, //  F · "pedidos de remoção… verificar se saíram do ar"
  w(87) - 0.1, //  S · "no Brasil, a LGPD… exclusão de dados"
  w(106) - 0.1, // F · "atenção: não apaga tudo… sua autorização"
  w(123) - 0.1, // S · "gratuito e de código aberto… IA pode ter custos"
  w(138) - 0.1, // F · "comenta SUMIR que eu compartilho o link"
  w(149) - 0.1, // S · "me segue"
];
export const DURATION = VOICE_END + 0.6;
export const FULL = [false, true, false, true, false, true, false, true, false, true, false];
export const BEATS = CUT.map((t0, i) => ({t0, t1: i + 1 < CUT.length ? CUT[i + 1] : DURATION, full: FULL[i]}));

export const fullAt = (t: number) => {
  const b = BEATS.find((x) => t >= x.t0 && t < x.t1) ?? BEATS[BEATS.length - 1];
  return b.full ? 1 : 0;
};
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
  const s = (full ? 1 : 0.8) * push;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1080, transformOrigin: '540px 540px', transform: `translateY(${cy - 540}px) scale(${s})`}}>
      {children}
    </div>
  );
};

/** título pesado (Anton), palavra a palavra da direita; palavras com * ficam no acento */
export const Title: React.FC<{text: string; x: number; y: number; t0: number; size?: number; color?: string; align?: 'left' | 'center'; gap?: number; out?: number}> = ({text, x, y, t0, size = 150, color = INK, align = 'center', gap = 2, out}) => {
  const t = useT();
  if (t < t0) return null;
  const q = out === undefined ? 0 : EXIT(clamp01((t - out) / OUT));
  if (q >= 1) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: 1 - q, filter: q > 0 ? `blur(${q * 10}px)` : undefined, transform: `translate(${align === 'center' ? '-50%' : '0'}, -50%) translateX(${-q * 160}px)`, fontFamily: HEAVY, fontSize: size, lineHeight: 0.95, color, whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: '0.005em'}}>
      {text.split(' ').map((s, i) => (
        <span key={i} style={{display: 'inline-block', margin: '0 0.08em', color: s.startsWith('*') ? ACC : undefined, ...slide(t, t0 + i * (gap / FPS), 260)}}>{s.replace('*', '')}</span>
      ))}
    </div>
  );
};

// ───────── fundo vivo ─────────
export const Fundo: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: BG}}>
    <AbsoluteFill style={{background: `radial-gradient(70% 40% at ${50 + Math.sin(t * 0.35) * 14}% ${30 + Math.cos(t * 0.27) * 6}%, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%)`}} />
    <AbsoluteFill style={{background: `radial-gradient(50% 30% at ${80 + Math.cos(t * 0.3) * 8}% ${8 + Math.sin(t * 0.4) * 4}%, rgba(14,159,91,0.07), transparent 70%)`}} />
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
        {cols.map((x, i) => <line key={`c${i}`} x1={x} y1={0} x2={x} y2={H * intro} stroke={INK} strokeWidth={0.8} opacity={i % 5 === 0 ? 0.06 : 0.028} />)}
        {rows.map((y, i) => <line key={`r${i}`} x1={0} y1={y} x2={W * intro} y2={y} stroke={INK} strokeWidth={0.8} opacity={i % 5 === 0 ? 0.06 : 0.028} />)}
      </g>
    </svg>
  );
};

export const Grao: React.FC<{frame: number}> = ({frame}) => (
  <AbsoluteFill style={{mixBlendMode: 'multiply', opacity: 0.08, pointerEvents: 'none'}}>
    <svg width={W} height={H}>
      <filter id="grao"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 97} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width={W} height={H} filter="url(#grao)" />
    </svg>
  </AbsoluteFill>
);

// ───────── legenda: a fala inteira ─────────
const KEY = /^(nome|telefone|endereço|gratuita|remove-your-data|claude|codex|proteger|remoção|saíram|lgpd|exclusão|atenção|apagar|autorização|gratuito|aberto|custos|sumir|link)$/i;
const bare = (s: string) => s.replace(/[.,:;!?…]/g, '');
type Chunk = {a: number; b: number};
export const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let a = 0;
  let len = 0;
  WORDS.forEach((wd, i) => {
    len += wd.t.length + 1;
    const end = /[.?!:…]$/.test(wd.t);
    const comma = /,$/.test(wd.t);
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
  const size = text.length <= 16 ? 86 : text.length <= 24 ? 76 : 66;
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
    const key = KEY.test(bare(WORDS[i].t));
    return (
      <span key={i} style={{display: 'inline-block', margin: '0 0.12em', opacity: Math.min(1, p * 2.2), transform: `translateX(${(1 - p) * 90}px)`, filter: p < 0.9 ? `blur(${(1 - p) * 8}px)` : undefined, color: key ? ACC : INK, fontStyle: key ? 'italic' : 'normal'}}>
        {WORDS[i].t}
      </span>
    );
  };
  const l1 = br < 0 ? idx : idx.filter((i) => i <= br);
  const l2 = br < 0 ? [] : idx.filter((i) => i > br);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, transform: `translateY(-50%) translateX(${-q * 60}px)`, textAlign: 'center', fontFamily: SERIF, fontSize: size, lineHeight: 1.04, color: INK, whiteSpace: 'nowrap', opacity: 1 - q, textShadow: `0 0 24px ${BG}, 0 0 10px ${BG}`}}>
      <div>{l1.map(word)}</div>
      {l2.length > 0 && <div>{l2.map(word)}</div>}
    </div>
  );
};

export {SANS, SERIF, prog, ease, clamp01, useT, FPS};
