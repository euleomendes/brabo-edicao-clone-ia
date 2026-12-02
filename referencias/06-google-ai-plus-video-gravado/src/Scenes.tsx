// GOOGLE AI PLUS · cenas. Pictogramas chapados (tinta + azul), cada elemento nasce numa palavra da fala.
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

// ───────── 01 · S · HOOK — "Se você faz faculdade, o Google está oferecendo um ano grátis de IA, mas tem um prazo para aproveitar."
// A página oficial já está na tela no frame 0; o "1 ano grátis" é circulado na fala.
export const S1: React.FC = () => {
  const t = useT();
  const p = en(t, -0.35, 0.9); // já entra quase pronta no primeiro frame
  const push = 1 + 0.06 * prog(t, 0, w(14), (x) => x);
  const CW = 960;
  const CH = 644; // recorte 2160×1450 → 960×644
  const top = 40;
  const sand = prog(t, w(17), 1.4, (x) => x);
  return (
    <Stage full={false}>
      <div style={{position: 'absolute', left: 540 - CW / 2, top: top + (1 - p) * 80, width: CW, height: CH, borderRadius: 30, overflow: 'hidden', background: '#fff', opacity: clamp01(p * 1.6),
        boxShadow: '0 34px 70px rgba(0,0,0,0.20), 0 4px 10px rgba(0,0,0,0.10)', transformOrigin: '30% 45%', transform: `perspective(1600px) rotateX(${(1 - p) * 18}deg) scale(${push})`}}>
        <Img src={staticFile('ref/hook-students.png')} style={{width: CW, height: CH}} />
      </div>
      <Svg>
        {/* "1 ano grátis" no print: centro ≈ (310, 284) no cartão */}
        <Ring cx={540 - CW / 2 + CW * 0.3 + (330 - CW * 0.3) * push} cy={top + CH * 0.45 + (286 - CH * 0.45) * push} rx={238 * push} ry={58 * push} t0={w(9) - 0.1} w={10} />
        <Pop x={930} y={60} t0={w(3) - 0.2} s={1.15} rot={14}><Cap /></Pop>
        <Pop x={190} y={830} t0={w(17) - 0.25} s={1.25}><Hourglass sand={sand} /></Pop>
      </Svg>
      <Title text="1 ANO *GRÁTIS" x={540} y={830} t0={w(9) - 0.05} size={140} out={w(14) - 0.25} />
      <Title text="TEM *PRAZO" x={600} y={830} t0={w(15) - 0.05} size={140} />
    </Stage>
  );
};

// ───────── 03 · F — "Até 31 de dezembro"
// Calendário + a frase oficial da página do Google ("Resgate até 31 de dezembro de 2026.")
export const S3: React.FC = () => {
  const t = useT();
  const t0 = BEATS[1].t0;
  const p = en(t, t0, 0.9);
  const head = en(t, w(23) - 0.1, 0.7);
  const tick = Math.min(31, Math.max(1, Math.round(1 + 30 * prog(t, t0 + 0.05, w(21) + 0.25 - t0, GLIDE))));
  const K = 0.78; // calendário menor para caber a frase oficial embaixo
  return (
    <Stage full>
      <div style={{position: 'absolute', left: 540 - 280, top: 400 - 320 + (1 - p) * 80, width: 560, height: 640, background: '#fff', borderRadius: 36, boxShadow: '0 30px 60px rgba(0,0,0,0.16), 0 4px 10px rgba(0,0,0,0.10)', overflow: 'hidden', opacity: clamp01(p * 2), transform: `perspective(1600px) rotateX(${(1 - p) * 24}deg) scale(${K})`}}>
        <div style={{height: 170, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAVY, fontSize: 120, color: BG, letterSpacing: '0.04em', clipPath: `inset(0 ${(1 - head) * 100}% 0 0)`}}>DEZEMBRO</div>
        <div style={{position: 'absolute', top: 170, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAVY, fontSize: 330, color: INK, lineHeight: 1}}>{tick}</div>
      </div>
      <Svg>
        <Ring cx={540} cy={400 + 90 * K} rx={210 * K} ry={170 * K} t0={w(21) + 0.15} w={11} />
      </Svg>
      {/* print oficial: 855×125 */}
      <Shot src="ref/nota-prazo.png" x={540} y={860} w={980} h={143} t0={w(23) - 0.05} hi={en(t, w(23) + 0.35, 0.5)} />
    </Stage>
  );
};

// ───────── 04 · S — "estudantes universitários elegíveis podem ativar gratuitamente"
// Foto real de universitários + selo de elegível + chave que liga em "ativar".
export const S4: React.FC = () => {
  const t = useT();
  const t0 = BEATS[2].t0;
  const on = en(t, w(28) - 0.05, 0.5);
  const tp = en(t, w(27) - 0.2, 0.8);
  return (
    <Stage full={false}>
      <Shot src="ref/foto-sala-de-aula.jpg" x={540} y={320} w={940} h={560} t0={t0} hi={en(t, w(26), 0.5)} />
      <Svg>
        <Pop x={930} y={570} t0={w(26) - 0.05} s={1.25}>
          <circle r={58} fill={ACC} />
          <path d="M-26 2 L-6 22 L28 -18" fill="none" stroke={BG} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        </Pop>
        <Pop x={150} y={80} t0={w(25) - 0.1} s={1.1} rot={-14}><Cap /></Pop>
        {tp > 0 && (
          <g transform={`translate(540 ${820 + (1 - tp) * 40})`} opacity={clamp01(tp * 2)}>
            <rect x={-150} y={-70} width={300} height={140} rx={70} fill={on > 0.5 ? ACC : 'rgba(17,17,17,0.18)'} />
            <circle cx={lerp(-80, 80, on)} cy={0} r={56} fill="#fff" />
          </g>
        )}
      </Svg>
    </Stage>
  );
};

// ───────── 05 · F — "o plano Google AI Plus por 12 meses."
// Cartão oficial do Google AI Plus: o preço é riscado e vira GRÁTIS; os 12 meses acendem.
const MESES = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
export const S5: React.FC = () => {
  const t = useT();
  const t0 = BEATS[3].t0;
  const fill = prog(t, w(36) - 0.1, w(37, 'e') - w(36) + 0.3, (x) => x);
  const CW = 420;
  const CH = Math.round((CW * 1135) / 610); // 782
  const cx = 255;
  const cy = 470;
  const top = cy - CH / 2;
  const priceY = top + CH * (125 / 451); // linha "R$ 24,99/mês" no print
  const stamp = en(t, w(34) + 0.15, 0.6);
  return (
    <Stage full>
      <Shot src="ref/plano-ai-plus.png" x={cx} y={cy} w={CW} h={CH} t0={t0} hi={en(t, w(33) - 0.1, 0.5)} bg="#000" />
      <Svg>
        <Line d={`M${cx - 120} ${priceY + 4} L${cx + 120} ${priceY - 4}`} t0={w(34) - 0.05} dur={0.35} sw={10} />
        {stamp > 0 && (
          <g transform={`translate(${cx + 30} ${top + CH * 0.64}) rotate(-8) scale(${0.6 + 0.4 * stamp})`} opacity={clamp01(stamp * 2)}>
            <rect x={-150} y={-52} width={300} height={104} rx={18} fill={ACC} />
            <text x={0} y={30} textAnchor="middle" fontFamily={HEAVY} fontSize={84} fill={BG}>GRÁTIS</text>
          </g>
        )}
        {MESES.map((m, i) => {
          const c = i % 3;
          const r = Math.floor(i / 3);
          const x = 650 + c * 135;
          const y = 170 + r * 125;
          const lit = fill * 12 > i + 0.2;
          return (
            <Pop key={i} x={x} y={y} t0={w(35) + i * 0.03} s={1}>
              <rect x={-56} y={-48} width={112} height={96} rx={18} fill={lit ? ACC : '#fff'} stroke={lit ? ACC : 'rgba(17,17,17,0.14)'} strokeWidth={4} />
              <text x={0} y={20} textAnchor="middle" fontFamily={HEAVY} fontSize={54} fill={lit ? BG : INK}>{m}</text>
            </Pop>
          );
        })}
      </Svg>
      <Title text="*12 MESES" x={785} y={720} t0={w(36) - 0.05} size={120} />
    </Stage>
  );
};

// ───────── 06 · S — "E uma das ferramentas mais interessantes para estudar é o NotebookLM."
// No "Notebook" entra o topo da página oficial (hoje chamada Gemini Notebook).
export const S6: React.FC = () => {
  const t = useT();
  const tN = w(48) - 0.15;
  return (
    <Stage full={false}>
      <Svg>
        <Pop x={260} y={380} t0={w(41) - 0.05} s={1.4} out={tN}><Chip /></Pop>
        <Pop x={540} y={380} t0={w(41) + 0.05} s={1.6} out={tN}><Doc /></Pop>
        <Pop x={820} y={380} t0={w(41) + 0.15} s={1.4} out={tN}><Play /></Pop>
      </Svg>
      <Shot src="ref/nb-logo.svg" x={540} y={360} w={960} h={260} t0={tN + 0.05} hi={en(t, w(49) - 0.05, 0.5)} fit="contain" pad={56} />
      <Title text="NOTEBOOK *LM" x={540} y={720} t0={tN + 0.1} size={150} />
    </Stage>
  );
};

// ───────── 07 · F — "Imagina pegar um PDF da faculdade, colocar na ferramenta e transformar aquele material"
// O PDF cai dentro da janela oficial do NotebookLM (vídeo do site), que transforma o material.
export const S7: React.FC = () => {
  const t = useT();
  const drop = en(t, w(56) - 0.1, 0.9);
  const docO = 1 - prog(t, w(56) + 0.55, 0.25);
  const glow = en(t, w(60) - 0.05, 0.5);
  return (
    <Stage full>
      <Shot src="ref/nb-hero.mp4" video={{from: 9}} zoom={1.45} x={540} y={640} w={1020} h={538} t0={w(56) - 0.35} hi={glow} bg="#F1F5FB" />
      <Svg>
        {docO > 0 && (
          <g opacity={docO}>
            <Pop x={540} y={lerp(170, 620, drop)} t0={w(53) - 0.15} s={lerp(2.2, 0.7, drop)} rot={drop * 10}><Doc label="PDF" /></Pop>
          </g>
        )}
        <Pop x={880} y={150} t0={w(55) - 0.1} s={1.1} rot={12}><Cap /></Pop>
      </Svg>
      <Title text="*TRANSFORMA" x={540} y={1000} t0={w(60) - 0.05} size={120} />
    </Stage>
  );
};

// ───────── 08 · S — "em resumos, vídeos explicativos, slides e até quizzes para testar o que você aprendeu."
// Artes oficiais do NotebookLM, cada uma na sua palavra.
export const S8: React.FC = () => {
  const t = useT();
  const items = [
    {src: 'ref/nb-reports.png', x: 285, y: 250, t0: w(64) - 0.12},
    {src: 'ref/nb-video-overviews.png', x: 795, y: 250, t0: w(65) - 0.12},
    {src: 'ref/nb-slides.png', x: 285, y: 590, t0: w(67) - 0.12},
    {src: 'ref/nb-quizzes.png', x: 795, y: 590, t0: w(70) - 0.12},
  ];
  return (
    <Stage full={false}>
      {items.map((it, i) => (
        <Shot key={i} src={it.src} x={it.x} y={it.y} w={500} h={288} t0={it.t0} hi={i === 3 ? en(t, w(72) - 0.05, 0.5) : 0} bg="#F1F5FB" />
      ))}
    </Stage>
  );
};

// ───────── 09 · F — "Você também pode fazer perguntas e a IA responde com base nos materiais que você enviou, mostrando as fontes."
const Bubble: React.FC<{x: number; y: number; w: number; h: number; t0: number; dark?: boolean; tail: 'l' | 'r'; children?: React.ReactNode}> = ({x, y, w: bw, h, t0, dark, tail, children}) => {
  const t = useT();
  const p = en(t, t0, 0.8);
  if (p <= 0) return null;
  const tx = tail === 'r' ? x + bw - 60 : x + 60;
  return (
    <g opacity={clamp01(p * 2)} transform={`translate(${(1 - p) * (tail === 'r' ? 120 : -120)} 0)`}>
      <rect x={x} y={y} width={bw} height={h} rx={40} fill={dark ? INK : '#fff'} stroke={dark ? 'none' : 'rgba(17,17,17,0.10)'} strokeWidth={3} />
      <path d={`M${tx - 22} ${y + h - 4} L${tx + (tail === 'r' ? 36 : -36)} ${y + h + 40} L${tx + 22} ${y + h - 4} Z`} fill={dark ? INK : '#fff'} />
      {children}
    </g>
  );
};
export const S9: React.FC = () => {
  const t = useT();
  const type = prog(t, w(86), w(93, 'e') - w(86), (x) => x);
  const lines = [460, 400, 430, 260];
  return (
    <Stage full>
      <Svg>
        <Bubble x={420} y={60} w={560} h={150} t0={w(81) - 0.1} dark tail="r">
          <text x={700} y={162} textAnchor="middle" fontFamily={HEAVY} fontSize={110} fill={BG}>?</text>
          <rect x={470} y={118} width={150} height={16} rx={8} fill={BG} opacity={0.5} />
          <rect x={780} y={118} width={150} height={16} rx={8} fill={BG} opacity={0.5} />
        </Bubble>
        <Bubble x={100} y={300} w={640} h={330} t0={w(84) - 0.1} tail="l">
          <g transform="translate(172 362) scale(0.6)"><Chip /></g>
          {lines.map((len, i) => {
            const u = clamp01(type * lines.length - i);
            return <rect key={i} x={230} y={340 + i * 62} width={Math.max(0.01, (len - 40) * u)} height={20} rx={10} fill={INK} opacity={0.75} />;
          })}
        </Bubble>
        {/* fontes: cada linha da resposta aponta para um material enviado */}
        {[0, 1].map((k) => {
          const t0 = w(96) - 0.15 + k * 0.12;
          const y = 360 + k * 170;
          return (
            <g key={k}>
              <Line d={`M${740} ${380 + k * 124} C 800 ${380 + k * 124}, 800 ${y + 40}, 850 ${y + 40}`} t0={t0} dur={0.4} sw={8} />
              <Pop x={900} y={y + 40} t0={t0 + 0.15} s={1}><Doc label="PDF" /></Pop>
            </g>
          );
        })}
      </Svg>
      <Title text="COM *FONTES" x={540} y={830} t0={w(96) - 0.05} size={140} />
    </Stage>
  );
};

// ───────── 10 · S — "E o melhor é que dá para adaptar o estudo ao seu ritmo."
// Seção oficial "Aprenda do seu jeito com ferramentas de estudo personalizadas".
export const S10: React.FC = () => {
  const t = useT();
  const t0 = BEATS[8].t0;
  const drift = prog(t, t0, 3.5, (x) => x);
  return (
    <Stage full={false}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-drift * 30}px)`}}>
        <Shot src="ref/aprenda-seu-jeito.png" x={540} y={400} w={840} h={758} t0={t0} hi={en(t, w(104) - 0.05, 0.5)} />
      </div>
      <Title text="SEU *RITMO" x={540} y={880} t0={w(108) - 0.1} size={130} />
    </Stage>
  );
};

// ───────── 11 · F — "Só fica atento, a promoção exige comprovação de matrícula e pode gerar cobrança depois do período gratuito."
// Matrícula + a frase oficial da cobrança + linha do tempo grátis → R$.
export const S11: React.FC = () => {
  const t = useT();
  const bar = prog(t, w(123) - 0.1, w(126, 'e') - w(123) + 0.1, GLIDE);
  const coin = en(t, w(122) - 0.1, 0.8);
  return (
    <>
      <Stage full>
        <Svg>
          <Pop x={540} y={100} t0={w(112) - 0.15} s={1.2}><Warn /></Pop>
          <Card x={540} y={370} w={760} h={230} t0={w(115) - 0.1} hi={en(t, w(118), 0.5)}>
            <g transform="translate(-250 0) scale(1.2)"><Doc lines={4} /></g>
            <text x={-120} y={24} fontFamily={HEAVY} fontSize={84} fill={INK}>MATRÍCULA</text>
            <Line d="M272 -2 L296 22 L338 -26" t0={w(118) + 0.1} dur={0.35} sw={11} />
          </Card>
        </Svg>
        {/* print oficial: 1005×120 */}
        <Shot src="ref/nota-cobranca.png" x={540} y={610} w={960} h={115} t0={w(119) - 0.1} hi={en(t, w(122) - 0.05, 0.5)} />
        <Svg>
          {en(t, w(123) - 0.2, 0.6) > 0 && (
            <g opacity={en(t, w(123) - 0.2, 0.6)}>
              <rect x={90} y={780} width={600} height={70} rx={35} fill={INK} />
              <text x={390} y={830} textAnchor="middle" fontFamily={HEAVY} fontSize={44} fill={BG} letterSpacing="0.06em">12 MESES GRÁTIS</text>
              <rect x={710} y={800} width={Math.max(0.01, 140 * bar)} height={30} rx={15} fill={ACC} />
            </g>
          )}
          {coin > 0 && (
            <g transform={`translate(940 815) scale(${0.4 + 0.6 * coin})`} opacity={clamp01(coin * 2)}>
              <circle r={88} fill={ACC} />
              <circle r={70} fill="none" stroke={BG} strokeWidth={5} opacity={0.6} />
              <text x={0} y={26} textAnchor="middle" fontFamily={HEAVY} fontSize={78} fill={BG}>R$</text>
            </g>
          )}
        </Svg>
      </Stage>
    </>
  );
};

// ───────── 12 · S — "Então compartilhe esse vídeo com alguém que faz faculdade e já me segue para aprender mais sobre IA."
// Vídeo → seta → foto real de universitários + botão SEGUIR.
export const S12: React.FC = () => {
  const t = useT();
  const press = prog(t, w(139) - 0.1, 0.25) * (1 - prog(t, w(139) + 0.15, 0.3));
  const on = en(t, w(139) - 0.05, 0.4);
  const bp = en(t, w(137) - 0.2, 0.8);
  return (
    <Stage full={false}>
      <Shot src="ref/foto-campus.jpg" x={790} y={340} w={460} h={330} t0={w(132) - 0.1} hi={en(t, w(135) - 0.05, 0.5)} />
      <Svg>
        <Pop x={190} y={330} t0={w(128) - 0.15} s={1.9}><Play /></Pop>
        <Line d="M320 320 C 390 220, 470 220, 535 290" t0={w(131) - 0.1} dur={0.6} sw={12} />
        <Line d="M505 248 L537 294 L480 304" t0={w(131) + 0.35} dur={0.3} sw={12} />
        <Pop x={990} y={190} t0={w(135) - 0.1} s={1.05} rot={14}><Cap /></Pop>
        {bp > 0 && (
          <g transform={`translate(540 ${760 + (1 - bp) * 50}) scale(${1 - press * 0.08})`} opacity={clamp01(bp * 2)}>
            <rect x={-260} y={-80} width={520} height={160} rx={80} fill={on > 0.5 ? ACC : INK} />
            <text x={0} y={30} textAnchor="middle" fontFamily={HEAVY} fontSize={90} fill={BG} letterSpacing="0.04em">{on > 0.5 ? 'SEGUINDO' : 'SEGUIR'}</text>
          </g>
        )}
      </Svg>
    </Stage>
  );
};

export {SANS};
