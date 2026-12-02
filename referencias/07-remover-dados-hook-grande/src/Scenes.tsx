// REMOVER DADOS · cenas. Pictogramas chapados (tinta + azul), cada elemento nasce numa palavra da fala.
// Índices de palavra (w(n)) conferidos em src/words.ts.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile} from 'remotion';
import {ACC, BEATS, BG, clamp01, en, EXIT, GLIDE, HEAVY, INK, OUT, prog, SANS, SOFT, Stage, Title, useT, w} from './core.tsx';

export const Batida: React.FC<{i: number; children: React.ReactNode}> = ({i, children}) => {
  const t = useT();
  const b = BEATS[i];
  if (t < b.t0 - 0.02 || t >= b.t1) return null;
  const q = i === BEATS.length - 1 ? 0 : EXIT(clamp01((t - (b.t1 - OUT)) / OUT));
  return <AbsoluteFill style={{opacity: 1 - q, transform: `translateX(${-q * 220}px)`, filter: q > 0 ? `blur(${q * 10}px)` : undefined}}>{children}</AbsoluteFill>;
};

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;

/** pictograma que entra com pulo */
const Pop: React.FC<{x: number; y: number; t0: number; s?: number; children: React.ReactNode; rot?: number; out?: number}> = ({x, y, t0, s = 1, children, rot = 0, out}) => {
  const t = useT();
  const p = en(t, t0, 0.8);
  if (p <= 0) return null;
  const q = out === undefined ? 0 : EXIT(clamp01((t - out) / OUT));
  if (q >= 1) return null;
  const bounce = 1 + Math.sin(p * Math.PI) * 0.12;
  const bob = Math.sin((t - t0) * 2.2 + x * 0.01) * 4 * p;
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 60 + bob}) rotate(${(1 - p) * -20 + rot}) scale(${s * (0.3 + 0.7 * p) * bounce * (1 - q * 0.4)})`} opacity={clamp01(p * 2) * (1 - q)}>
      {children}
    </g>
  );
};

/** elipse no acento desenhada à caneta */
const Ring: React.FC<{cx: number; cy: number; rx: number; ry: number; t0: number; w?: number}> = ({cx, cy, rx, ry, t0, w: sw = 10}) => {
  const t = useT();
  const p = prog(t, t0, 0.55, GLIDE);
  if (p <= 0) return null;
  const d = `M${cx + rx},${cy} A${rx},${ry} 0 1 1 ${cx + rx * 0.98},${cy - ry * 0.22}`;
  return <path d={d} fill="none" stroke={ACC} strokeWidth={sw} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} transform={`rotate(-6 ${cx} ${cy})`} />;
};

/** traço que se desenha */
const Line: React.FC<{d: string; t0: number; dur?: number; c?: string; sw?: number}> = ({d, t0, dur = 0.5, c = ACC, sw = 12}) => {
  const t = useT();
  const p = prog(t, t0, dur, GLIDE);
  if (p <= 0) return null;
  return <path d={d} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />;
};

// ───────── pictogramas (origem no centro, ~100 u) ─────────
const Cap: React.FC<{tassel?: string}> = ({tassel = ACC}) => (
  <g>
    <path d="M-40 6 L-40 34 Q0 56 40 34 L40 6 Z" fill={INK} />
    <path d="M0 -40 L82 -6 L0 28 L-82 -6 Z" fill={INK} />
    <path d="M0 -6 L56 6 L56 44" fill="none" stroke={tassel} strokeWidth={6} strokeLinecap="round" />
    <rect x={50} y={40} width={12} height={22} rx={4} fill={tassel} />
  </g>
);
const Chip: React.FC = () => (
  <g>
    {[-30, -10, 10, 30].map((k) => (
      <g key={k} stroke={INK} strokeWidth={7} strokeLinecap="round">
        <line x1={k} y1={-50} x2={k} y2={-66} /><line x1={k} y1={50} x2={k} y2={66} />
        <line x1={-50} y1={k} x2={-66} y2={k} /><line x1={50} y1={k} x2={66} y2={k} />
      </g>
    ))}
    <rect x={-50} y={-50} width={100} height={100} rx={14} fill={INK} />
    <rect x={-30} y={-30} width={60} height={60} rx={8} fill={ACC} />
    <text x={0} y={15} textAnchor="middle" fontFamily={HEAVY} fontSize={42} fill={BG}>IA</text>
  </g>
);
const Hourglass: React.FC<{sand: number}> = ({sand}) => (
  <g>
    <rect x={-44} y={-66} width={88} height={12} rx={3} fill={INK} /><rect x={-44} y={54} width={88} height={12} rx={3} fill={INK} />
    <path d="M-34 -54 L34 -54 L5 0 L34 54 L-34 54 L-5 0 Z" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {/* areia de cima diminui, a de baixo cresce */}
    <path d={`M${-22 * (1 - sand)} ${-40 + 34 * sand} L${22 * (1 - sand)} ${-40 + 34 * sand} L0 -4 Z`} fill={ACC} />
    <path d={`M-26 48 L26 48 L${26 - 22 * sand} ${48 - 30 * sand} L${-26 + 22 * sand} ${48 - 30 * sand} Z`} fill={ACC} />
    {sand < 0.98 && <line x1={0} y1={-4} x2={0} y2={46} stroke={ACC} strokeWidth={3} />}
  </g>
);
const Doc: React.FC<{label?: string; lines?: number}> = ({label, lines = 4}) => (
  <g>
    <path d="M-48 -64 L26 -64 L48 -42 L48 64 L-48 64 Z" fill={BG} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M26 -64 L26 -42 L48 -42" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {label ? (
      <>
        <rect x={-36} y={-12} width={72} height={34} rx={5} fill={ACC} />
        <text x={0} y={14} textAnchor="middle" fontFamily={HEAVY} fontSize={28} fill={BG}>{label}</text>
        <rect x={-32} y={34} width={64} height={7} rx={3} fill={SOFT} />
      </>
    ) : (
      Array.from({length: lines}, (_, i) => <rect key={i} x={-32} y={-38 + i * 22} width={i === lines - 1 ? 40 : 64} height={8} rx={4} fill={INK} opacity={0.75} />)
    )}
  </g>
);
const Notebook: React.FC<{glow?: number}> = ({glow = 0}) => (
  <g>
    {glow > 0 && <circle cx={0} cy={0} r={90 + glow * 30} fill={ACC} opacity={0.12 * glow} />}
    <rect x={-52} y={-66} width={104} height={132} rx={10} fill={INK} />
    <rect x={-52} y={-66} width={18} height={132} rx={6} fill={ACC} />
    {[-44, -18, 8, 34].map((y) => <circle key={y} cx={-43} cy={y} r={4} fill={BG} />)}
    <text x={10} y={14} textAnchor="middle" fontFamily={HEAVY} fontSize={40} fill={BG}>LM</text>
  </g>
);
const Play: React.FC = () => (
  <g>
    <rect x={-60} y={-42} width={120} height={84} rx={12} fill={INK} />
    <path d="M-14 -20 L22 0 L-14 20 Z" fill={BG} />
  </g>
);
const Slide: React.FC = () => (
  <g>
    <rect x={-60} y={-44} width={120} height={80} rx={6} fill={BG} stroke={INK} strokeWidth={7} />
    <rect x={-42} y={-28} width={50} height={8} rx={4} fill={INK} />
    <rect x={-42} y={-8} width={36} height={30} rx={3} fill={ACC} />
    <rect x={4} y={-8} width={36} height={7} rx={3} fill={INK} opacity={0.6} />
    <rect x={4} y={6} width={28} height={7} rx={3} fill={INK} opacity={0.6} />
    <line x1={0} y1={36} x2={0} y2={58} stroke={INK} strokeWidth={7} />
    <line x1={-24} y1={60} x2={24} y2={60} stroke={INK} strokeWidth={7} strokeLinecap="round" />
  </g>
);
const Quiz: React.FC = () => (
  <g>
    {[-34, 0, 34].map((y) => (
      <g key={y}>
        <rect x={-56} y={y - 13} width={26} height={26} rx={6} fill="none" stroke={INK} strokeWidth={6} />
        <rect x={-18} y={y - 4} width={y === 0 ? 50 : 72} height={8} rx={4} fill={INK} opacity={0.75} />
      </g>
    ))}
  </g>
);
const Person: React.FC<{c?: string}> = ({c = INK}) => (
  <g fill={c}>
    <circle cx={0} cy={-62} r={19} />
    <path d="M-32 0 L-32 -22 Q-32 -40 -12 -40 L12 -40 Q32 -40 32 -22 L32 0 Z" />
  </g>
);
const Warn: React.FC = () => (
  <g>
    <path d="M0 -62 L66 52 L-66 52 Z" fill={ACC} stroke={ACC} strokeWidth={14} strokeLinejoin="round" />
    <rect x={-6} y={-24} width={12} height={46} rx={6} fill={BG} />
    <circle cx={0} cy={36} r={8} fill={BG} />
  </g>
);

/** cartão de conteúdo com fundo claro */
const Card: React.FC<{x: number; y: number; w: number; h: number; t0: number; hi?: number; children?: React.ReactNode}> = ({x, y, w: cw, h, t0, hi = 0, children}) => {
  const t = useT();
  const p = en(t, t0, 0.8);
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 50}) scale(${0.85 + 0.15 * p})`} opacity={clamp01(p * 2)}>
      <rect x={-cw / 2} y={-h / 2} width={cw} height={h} rx={28} fill="#FFFFFF" stroke={hi > 0 ? ACC : 'rgba(17,17,17,0.10)'} strokeWidth={hi > 0 ? 8 * hi : 3} />
      {children}
    </g>
  );
};

// ───────── imagem real (print/arte oficial) em cartão com entrada e destaque
const Shot: React.FC<{src: string; x: number; y: number; w: number; h: number; t0: number; hi?: number; tilt?: number; fit?: 'cover' | 'contain'; bg?: string; video?: {from: number}; zoom?: number; pad?: number}> = ({src, x, y, w: sw, h, t0, hi = 0, tilt = 0, fit = 'cover', bg = '#fff', video, zoom = 1, pad = 0}) => {
  const t = useT();
  const p = en(t, t0, 0.9);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x - sw / 2, top: y - h / 2 + (1 - p) * 90, width: sw, height: h, borderRadius: 30, overflow: 'hidden', background: bg, opacity: clamp01(p * 2.2),
      boxShadow: `0 30px 60px rgba(0,0,0,0.16), 0 4px 10px rgba(0,0,0,0.10), 0 0 0 ${hi * 8}px ${ACC}`,
      transform: `perspective(1600px) rotateX(${(1 - p) * 22}deg) rotate(${(1 - p) * -4 + tilt}deg) scale(${0.9 + 0.1 * p})`, filter: p < 0.9 ? `blur(${(1 - p) * 8}px)` : undefined}}>
      {video ? (
        <OffthreadVideo src={staticFile(src)} startFrom={Math.round(video.from * 30)} muted style={{width: '100%', height: '100%', objectFit: fit, transform: `scale(${zoom})`}} />
      ) : (
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: fit, padding: pad, boxSizing: 'border-box', transform: `scale(${zoom})`}} />
      )}
    </div>
  );
};

// ───────── helpers deste vídeo
/** marca-texto: retângulo arredondado que se desenha em volta de um trecho */
const Mark: React.FC<{x: number; y: number; w: number; h: number; t0: number; sw?: number}> = ({x, y, w: mw, h, t0, sw = 7}) => {
  const t = useT();
  const p = prog(t, t0, 0.45, GLIDE);
  if (p <= 0) return null;
  const r = Math.min(18, h / 2);
  return (
    <g>
      <rect x={x} y={y} width={mw} height={h} rx={r} fill={ACC} opacity={0.16 * p} />
      <rect x={x} y={y} width={mw} height={h} rx={r} fill="none" stroke={ACC} strokeWidth={sw} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    </g>
  );
};

/** pílula com nome de site */
const Pill: React.FC<{x: number; y: number; t0: number; text: string; size?: number; dark?: boolean}> = ({x, y, t0, text, size = 40, dark}) => {
  const t = useT();
  const p = en(t, t0, 0.7);
  if (p <= 0) return null;
  const pw = text.length * size * 0.56 + 70;
  return (
    <g transform={`translate(${x + (1 - p) * 120} ${y}) scale(${0.85 + 0.15 * p})`} opacity={clamp01(p * 2)}>
      <rect x={-pw / 2} y={-size * 0.95} width={pw} height={size * 1.9} rx={size * 0.95} fill={dark ? INK : '#fff'} stroke={dark ? INK : 'rgba(17,17,17,0.14)'} strokeWidth={3} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={size} fill={dark ? BG : INK}>{text}</text>
    </g>
  );
};

/** cartão que troca de imagem (prints em sequência) */
const Slides: React.FC<{items: {src: string; t: number}[]; x: number; y: number; w: number; h: number; t0: number; hi?: number; bg?: string}> = ({items, x, y, w: sw, h, t0, hi = 0, bg = '#000'}) => {
  const t = useT();
  const p = en(t, t0, 0.9);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x - sw / 2, top: y - h / 2 + (1 - p) * 90, width: sw, height: h, borderRadius: 30, overflow: 'hidden', background: bg, opacity: clamp01(p * 2.2),
      boxShadow: `0 30px 60px rgba(0,0,0,0.18), 0 4px 10px rgba(0,0,0,0.10), 0 0 0 ${hi * 8}px ${ACC}`, transform: `perspective(1600px) rotateX(${(1 - p) * 22}deg) scale(${0.9 + 0.1 * p})`}}>
      {items.map((it, i) => {
        const a = i === 0 ? 1 : prog(t, it.t, 0.35, GLIDE);
        if (a <= 0) return null;
        return <Img key={i} src={staticFile(it.src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: a, transform: `translateX(${(1 - a) * 60}px)`}} />;
      })}
    </div>
  );
};

const Shield: React.FC = () => (
  <g>
    <path d="M0 -70 L58 -46 L58 4 Q58 52 0 76 Q-58 52 -58 4 L-58 -46 Z" fill={ACC} />
    <path d="M-24 2 L-6 20 L28 -18" fill="none" stroke={BG} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Stamp: React.FC<{x: number; y: number; t0: number; text: string; rot?: number; size?: number}> = ({x, y, t0, text, rot = -8, size = 84}) => {
  const t = useT();
  const s = en(t, t0, 0.6);
  if (s <= 0) return null;
  const sw = text.length * size * 0.5 + 80;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1.6 - 0.6 * s})`} opacity={clamp01(s * 2)}>
      <rect x={-sw / 2} y={-size * 0.62} width={sw} height={size * 1.24} rx={18} fill={ACC} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={HEAVY} fontSize={size} fill={BG}>{text}</text>
    </g>
  );
};

/** emoji real (Apple Color Emoji) com pop e leve balanço */
const Emoji: React.FC<{ch: string; x: number; y: number; t0: number; size?: number; rot?: number}> = ({ch, x, y, t0, size = 120, rot = 0}) => {
  const t = useT();
  const p = en(t, t0, 0.6);
  if (p <= 0) return null;
  const sway = Math.sin(Math.max(0, t - t0) * 2.4) * 4;
  return (
    <div style={{position: 'absolute', left: x, top: y, fontSize: size, lineHeight: 1, transform: `translate(-50%, -50%) rotate(${rot + sway}deg) scale(${0.3 + 0.7 * p})`, opacity: clamp01(p * 2),
      fontFamily: '"Apple Color Emoji","Noto Color Emoji",sans-serif', filter: 'drop-shadow(0 14px 18px rgba(0,0,0,0.25))'}}>{ch}</div>
  );
};

// ───────── 01 · S · HOOK — "Seu nome, telefone e até endereço podem estar disponíveis em sites que você nem conhece."
// Painel real da ferramenta (dados de exemplo): cada dado é marcado na palavra; depois chovem os sites.
const CW = 700, CL = 540 - CW / 2, CT = 530; // cartão dash-pessoa (560×280) no palco
const HK = CW / 560;
const hx = (x: number) => CL + (x - 40) * HK;
const hy = (y: number) => CT + (y - 200) * HK;
export const S1: React.FC = () => {
  const t = useT();
  const sites = ['Whitepages', 'Spokeo', 'MyLife', 'Intelius', 'TruePeopleSearch', 'FastPeopleSearch'];
  const pos = [[130, 570], [985, 720], [110, 740], [990, 830], [270, 925], [760, 935]];
  const pulse = 1 + 0.04 * Math.sin(Math.max(0, t) * 5) * Math.exp(-Math.max(0, t) * 0.4);
  return (
    <Stage full={false}>
      {/* HOOK — já na tela no frame 0 */}
      <div style={{position: 'absolute', inset: 0, transform: `scale(${pulse})`, transformOrigin: '540px 180px'}}>
        <Title text="SEUS DADOS ESTÃO" x={540} y={60} t0={-0.9} size={128} />
        <Title text="*EXPOSTOS NA *INTERNET" x={540} y={225} t0={-0.85} size={128} />
        <Title text="E VOCÊ NÃO SABIA!" x={540} y={390} t0={-0.8} size={128} />
      </div>
      <Shot src="ref/dash-pessoa.png" x={540} y={CT + CW / 4} w={CW} h={CW / 2} t0={-0.6}  bg="#000" />
      <Svg>
        <Mark x={hx(55)} y={hy(232)} w={(470 - 55) * HK + 14} h={70 * HK} t0={w(1) - 0.1} sw={6} />
        <Mark x={hx(290)} y={hy(394)} w={(476 - 290) * HK + 8} h={30 * HK} t0={w(2) - 0.1} sw={5} />
        <Mark x={hx(55)} y={hy(343)} w={(484 - 55) * HK + 8} h={30 * HK} t0={w(5) - 0.1} sw={5} />
        {sites.map((s, i) => (
          <Pill key={s} x={pos[i][0]} y={pos[i][1]} t0={w(10) - 0.1 + i * 0.09} text={s} size={34} dark={i % 2 === 1} />
        ))}
      </Svg>
      <Emoji ch="🔓" x={CL + CW + 20} y={CT + 10} t0={-0.5} size={200} rot={12} />
    </Stage>
  );
};

// ───────── 02 · F — "E a inteligência artificial pode ajudar a tirar essas informações de lá."
export const S2: React.FC = () => {
  const t = useT();
  return (
    <Stage full>
      <Svg>
        <Pop x={540} y={170} t0={BEATS[1].t0 - 0.05} s={1.7}><Chip /></Pop>
      </Svg>
      <Shot src="ref/info-titulo.png" x={540} y={560} w={1000} h={284} t0={BEATS[1].t0 + 0.1} hi={en(t, w(22) - 0.05, 0.5)} bg="#062" />
      <Title text="*TIRAR DE LÁ" x={540} y={860} t0={w(22) - 0.05} size={120} />
    </Stage>
  );
};

// ───────── 03 · S — "Existe uma ferramenta gratuita chamada remove-your-data,"
export const S3: React.FC = () => {
  const t = useT();
  const t0 = BEATS[2].t0;
  return (
    <Stage full={false}>
      <Shot src="ref/ryd-og.png" x={540} y={300} w={960} h={480} t0={t0} hi={en(t, w(32) - 0.05, 0.5)} />
      <Svg>
        <Stamp x={820} y={540} t0={w(30) - 0.05} text="GRÁTIS" />
      </Svg>
      <Title text="*REMOVE-YOUR-DATA" x={540} y={790} t0={w(32) - 0.05} size={110} />
    </Stage>
  );
};

// ───────── 04 · F — "que funciona com agentes de IA como Claude Code e Codex, e olha só como ela funciona."
export const S4: React.FC = () => {
  const t = useT();
  const t0 = BEATS[3].t0;
  return (
    <Stage full>
      <Slides items={[{src: 'ref/ryd-works.png', t: 0}, {src: 'ref/ryd-prompt.png', t: w(45) - 0.1}]} x={540} y={330} w={1000} h={562} t0={t0} hi={en(t, w(40) - 0.05, 0.5)} />
      <Title text="CLAUDE CODE" x={540} y={760} t0={w(40) - 0.05} size={120} />
      <Title text="*CODEX" x={540} y={900} t0={w(43) - 0.05} size={120} />
    </Stage>
  );
};

// ───────── 05 · S — "Você informa quais dados quer proteger, e a ferramenta ajuda a encontrar sites que divulgam essas informações."
export const S5: React.FC = () => {
  const t = useT();
  const t0 = BEATS[4].t0;
  return (
    <Stage full={false}>
      <Shot src="ref/dash-pessoa.png" x={500} y={230} w={840} h={420} t0={t0} hi={en(t, w(55) - 0.05, 0.5)} bg="#000" />
      <Svg>
        <Pop x={960} y={90} t0={w(55) - 0.15} s={1.2}><Shield /></Pop>
      </Svg>
      <Shot src="ref/dash-listagens.png" x={540} y={700} w={960} h={341} t0={w(61) - 0.15} hi={en(t, w(64) - 0.05, 0.5)} bg="#000" />
    </Stage>
  );
};

// ───────── 06 · F — "Depois, ela orienta os pedidos de remoção, acompanha as respostas e permite verificar se os dados realmente saíram do ar."
export const S6: React.FC = () => {
  const t = useT();
  const t0 = BEATS[5].t0;
  return (
    <Stage full>
      <Slides
        items={[
          {src: 'ref/ryd-recap.png', t: 0},
          {src: 'ref/ryd-respostas.png', t: w(74) - 0.1},
          {src: 'ref/ryd-gone.png', t: w(79) - 0.1},
        ]}
        x={540} y={300} w={1000} h={562} t0={t0} hi={en(t, w(84) - 0.05, 0.5)}
      />
      <Shot src="ref/info-placar.png" x={540} y={800} w={1000} h={357} t0={w(84) - 0.15} bg="#000" />
    </Stage>
  );
};

// ───────── 07 · S — "Aqui no Brasil, a LGPD também garante o direito de solicitar a exclusão de dados pessoais em determinadas situações."
export const S7: React.FC = () => {
  const t = useT();
  const t0 = BEATS[6].t0;
  return (
    <Stage full={false}>
      <Shot src="ref/lgpd-cabecalho.png" x={540} y={150} w={900} h={210} t0={t0} />
      <Shot src="ref/lgpd-nome.png" x={540} y={340} w={960} h={105} t0={w(91) - 0.15} hi={en(t, w(91), 0.5)} />
      <Shot src="ref/lgpd-vi2.png" x={540} y={500} w={884} h={130} t0={w(97) - 0.15} hi={en(t, w(99) - 0.05, 0.5)} />
      <Title text="DIREITO DE *EXCLUSÃO" x={540} y={740} t0={w(99) - 0.05} size={105} />
    </Stage>
  );
};

// ───────── 08 · F — "Mas atenção, isso não significa apagar tudo da internet, e algumas etapas podem precisar da sua autorização."
export const S8: React.FC = () => {
  const t = useT();
  return (
    <Stage full>
      <Svg>
        <Pop x={540} y={90} t0={BEATS[7].t0 - 0.05} s={1.2}><Warn /></Pop>
      </Svg>
      <Title text="NÃO APAGA *TUDO" x={540} y={300} t0={w(109) - 0.05} size={120} />
      <Shot src="ref/ryd-aprovar.png" x={540} y={680} w={1000} h={562} t0={w(116) - 0.15} hi={en(t, w(122) - 0.05, 0.5)} bg="#000" />
    </Stage>
  );
};

// ───────── 09 · S — "O projeto é gratuito e de código aberto, embora a IA utilizada possa ter custos."
export const S9: React.FC = () => {
  const t = useT();
  const t0 = BEATS[8].t0;
  const coin = en(t, w(137) - 0.15, 0.7);
  return (
    <Stage full={false}>
      <Shot src="ref/info-numeros.png" x={540} y={110} w={980} h={160} t0={t0} hi={en(t, w(126) - 0.05, 0.5)} bg="#000" />
      <Shot src="ref/ryd-og.png" x={370} y={420} w={640} h={320} t0={w(128) - 0.15} hi={en(t, w(130) - 0.05, 0.5)} />
      <Svg>
        <Pop x={850} y={360} t0={w(133) - 0.1} s={1.2}><Chip /></Pop>
        {coin > 0 && (
          <g transform={`translate(930 500) scale(${0.4 + 0.6 * coin})`} opacity={clamp01(coin * 2)}>
            <circle r={70} fill={ACC} />
            <circle r={55} fill="none" stroke={BG} strokeWidth={4} opacity={0.6} />
            <text x={0} y={22} textAnchor="middle" fontFamily={HEAVY} fontSize={64} fill={BG}>$</text>
          </g>
        )}
      </Svg>
      <Title text="CÓDIGO *ABERTO" x={540} y={760} t0={w(129) - 0.05} size={120} />
    </Stage>
  );
};

// ───────── 10 · F — "Quer conhecer a ferramenta? Comenta SUMIR que eu compartilho o link."
export const S10: React.FC = () => {
  const t = useT();
  const t0 = BEATS[9].t0;
  const word = 'SUMIR';
  const typed = Math.floor(clamp01((t - (w(143) - 0.05)) / 0.5) * word.length);
  const send = en(t, w(143, 'e'), 0.4);
  const p = en(t, t0, 0.8);
  return (
    <Stage full>
      <div style={{position: 'absolute', left: 60, top: 140 + (1 - p) * 60, width: 960, height: 200, borderRadius: 100, background: '#fff', opacity: clamp01(p * 2),
        boxShadow: `0 24px 50px rgba(0,0,0,0.14), 0 0 0 ${send * 8}px ${ACC}`, display: 'flex', alignItems: 'center', padding: '0 40px', gap: 30}}>
        <div style={{width: 120, height: 120, borderRadius: 60, background: INK, flexShrink: 0}} />
        <div style={{flex: 1, fontFamily: HEAVY, fontSize: 110, color: typed > 0 ? ACC : 'rgba(17,17,17,0.25)', letterSpacing: '0.04em'}}>
          {typed > 0 ? word.slice(0, typed) : 'Comente…'}
          {typed > 0 && typed < word.length && <span style={{color: INK}}>|</span>}
        </div>
        <div style={{width: 110, height: 110, borderRadius: 55, background: send > 0.5 ? ACC : 'rgba(17,17,17,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + Math.sin(send * Math.PI) * 0.15})`}}>
          <svg width={60} height={60} viewBox="-30 -30 60 60"><path d="M-18 -18 L22 0 L-18 18 L-10 0 Z" fill={send > 0.5 ? BG : INK} /></svg>
        </div>
      </div>
      <Title text="COMENTA *SUMIR" x={540} y={470} t0={w(142) - 0.05} size={120} />
      <Shot src="ref/ryd-works.png" x={540} y={800} w={760} h={427} t0={w(148) - 0.2} hi={en(t, w(148), 0.5)} bg="#000" />
    </Stage>
  );
};

// ───────── 11 · S — "E já me segue para acompanhar mais novidades sobre inteligência artificial."
// Fecha com a mesma referência do começo: o cartão de dados, agora REMOVIDO.
export const S11: React.FC = () => {
  const t = useT();
  const t0 = BEATS[10].t0;
  const press = prog(t, w(152) - 0.1, 0.25) * (1 - prog(t, w(152) + 0.15, 0.3));
  const on = en(t, w(152) - 0.05, 0.4);
  const bp = en(t, w(150) - 0.2, 0.8);
  return (
    <Stage full={false}>
      <Shot src="ref/dash-pessoa.png" x={540} y={260} w={800} h={400} t0={t0} bg="#000" />
      <Svg>
        <Stamp x={700} y={330} t0={t0 + 0.35} text="REMOVIDO" size={90} rot={-10} />
        {bp > 0 && (
          <g transform={`translate(540 ${700 + (1 - bp) * 50}) scale(${1 - press * 0.08})`} opacity={clamp01(bp * 2)}>
            <rect x={-260} y={-80} width={520} height={160} rx={80} fill={on > 0.5 ? ACC : INK} />
            <text x={0} y={30} textAnchor="middle" fontFamily={HEAVY} fontSize={90} fill={BG} letterSpacing="0.04em">{on > 0.5 ? 'SEGUINDO' : 'SEGUIR'}</text>
          </g>
        )}
      </Svg>
      <Emoji ch="🔒" x={950} y={90} t0={t0 + 0.6} size={190} rot={10} />
    </Stage>
  );
};

export const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
