// BLUEPRINT 05 · cenas. Pictogramas chapados preto + vermelho, no idioma da capa da The Economist.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {at, BEATS, BG, clamp01, DIM, en, EXIT, GLIDE, HEAVY, INK, OUT, prog, RED, Stage, Title, useT} from './core.tsx';

export const Batida: React.FC<{i: number; children: React.ReactNode}> = ({i, children}) => {
  const t = useT();
  const b = BEATS[i];
  if (t < b.t0 - 0.02 || t >= b.t1) return null;
  const q = i === BEATS.length - 1 ? 0 : EXIT(clamp01((t - (b.t1 - OUT)) / OUT));
  return <AbsoluteFill style={{opacity: 1 - q, transform: `translateX(${-q * 220}px)`, filter: q > 0 ? `blur(${q * 10}px)` : undefined}}>{children}</AbsoluteFill>;
};

// ───────── pictogramas (origem no centro, ~100 u) ─────────
const Tank: React.FC<{c?: string}> = ({c = INK}) => (
  <g fill={c}>
    <rect x={-62} y={0} width={124} height={28} rx={14} />
    <path d="M-52 2 L-40 -24 L46 -24 L56 2 Z" />
    <rect x={-26} y={-46} width={50} height={26} rx={8} />
    <rect x={18} y={-40} width={78} height={9} rx={3} />
    {[-42, -21, 0, 21, 42].map((x) => <circle key={x} cx={x} cy={14} r={7} fill={BG} />)}
  </g>
);
const Missile: React.FC<{c?: string}> = ({c = INK}) => (
  <g transform="rotate(35)">
    <path d="M-13 -40 Q0 -78 13 -40 L13 40 L-13 40 Z" fill={c} />
    <path d="M-13 18 L-30 46 L-13 40 Z M13 18 L30 46 L13 40 Z" fill={c} />
    <path d="M-10 44 Q0 86 10 44 Z" fill={RED} />
  </g>
);
const ChartDown: React.FC<{p?: number}> = ({p = 1}) => (
  <g>
    <path d="M-60 -60 L-60 60 L64 60" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="square" />
    <polyline points="-48,-44 -20,-14 4,-30 46,34" fill="none" stroke={RED} strokeWidth={12} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    {p > 0.95 && <path d="M54 46 L26 40 L50 20 Z" fill={RED} />}
  </g>
);
const Chip: React.FC<{c?: string; core?: string}> = ({c = INK, core = RED}) => (
  <g>
    {[-30, -10, 10, 30].map((k) => (
      <g key={k} stroke={c} strokeWidth={7} strokeLinecap="round">
        <line x1={k} y1={-50} x2={k} y2={-66} /><line x1={k} y1={50} x2={k} y2={66} />
        <line x1={-50} y1={k} x2={-66} y2={k} /><line x1={50} y1={k} x2={66} y2={k} />
      </g>
    ))}
    <rect x={-50} y={-50} width={100} height={100} rx={14} fill={c} />
    <rect x={-30} y={-30} width={60} height={60} rx={8} fill={core} />
    <text x={0} y={15} textAnchor="middle" fontFamily={HEAVY} fontSize={42} fill={BG}>AI</text>
  </g>
);
const Person: React.FC<{c?: string}> = ({c = INK}) => (
  <g fill={c}>
    <circle cx={0} cy={-62} r={17} />
    <path d="M-30 0 L-30 -22 Q-30 -40 -12 -40 L12 -40 Q30 -40 30 -22 L30 0 Z" />
  </g>
);
const Hourglass: React.FC = () => (
  <g>
    <rect x={-40} y={-62} width={80} height={10} fill={INK} /><rect x={-40} y={52} width={80} height={10} fill={INK} />
    <path d="M-32 -52 L32 -52 L4 0 L32 52 L-32 52 L-4 0 Z" fill="none" stroke={INK} strokeWidth={7} />
    <path d="M-20 -40 L20 -40 L0 -6 Z M-24 48 L24 48 L0 22 Z" fill={RED} />
  </g>
);
const Pen: React.FC = () => (
  <g transform="rotate(-35)">
    <rect x={-14} y={-80} width={28} height={70} rx={4} fill={INK} />
    <path d="M-20 -10 L20 -10 L0 50 Z" fill={INK} />
    <circle cx={0} cy={18} r={6} fill={BG} />
    <rect x={-14} y={-80} width={28} height={14} fill={RED} />
  </g>
);
const Camera: React.FC = () => (
  <g>
    <rect x={-66} y={-34} width={102} height={68} rx={10} fill={INK} />
    <path d="M40 -10 L72 -30 L72 30 L40 10 Z" fill={INK} />
    <circle cx={-38} cy={-52} r={18} fill={INK} /><circle cx={4} cy={-52} r={18} fill={INK} />
    <circle cx={-38} cy={-52} r={6} fill={RED} /><circle cx={4} cy={-52} r={6} fill={RED} />
  </g>
);
const Cursor: React.FC = () => (
  <g>
    <path d="M-30 -60 L36 4 L4 8 L22 46 L8 54 L-10 16 L-30 36 Z" fill={INK} />
  </g>
);
const Bulb: React.FC = () => (
  <g>
    <circle cx={0} cy={-14} r={36} fill={RED} />
    <rect x={-16} y={18} width={32} height={22} rx={4} fill={INK} />
    <rect x={-10} y={42} width={20} height={8} rx={3} fill={INK} />
  </g>
);

/** pictograma que entra com pulo */
const Pop: React.FC<{x: number; y: number; t0: number; s?: number; children: React.ReactNode; rot?: number}> = ({x, y, t0, s = 1, children, rot = 0}) => {
  const t = useT();
  const p = en(t, t0, 0.8);
  if (p <= 0) return null;
  const bounce = 1 + Math.sin(p * Math.PI) * 0.12;
  const bob = Math.sin((t - t0) * 2.2 + x * 0.01) * 4 * p;
  return <g transform={`translate(${x} ${y + (1 - p) * 60 + bob}) rotate(${(1 - p) * -20 + rot}) scale(${s * (0.3 + 0.7 * p) * bounce})`} opacity={clamp01(p * 2)}>{children}</g>;
};

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>;

/** elipse vermelha desenhada à caneta */
const Ring: React.FC<{cx: number; cy: number; rx: number; ry: number; t0: number; w?: number}> = ({cx, cy, rx, ry, t0, w = 8}) => {
  const t = useT();
  const p = prog(t, t0, 0.55, GLIDE);
  if (p <= 0) return null;
  const d = `M${cx + rx},${cy} A${rx},${ry} 0 1 1 ${cx + rx * 0.98},${cy - ry * 0.22}`;
  return <path d={d} fill="none" stroke={RED} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} transform={`rotate(-6 ${cx} ${cy})`} />;
};

// ───────── a capa ─────────
const CW = 608;
const CH = 812;
const Cover: React.FC<{w: number; style?: React.CSSProperties; focus?: [number, number]; zoom?: number}> = ({w, style, focus = [0.5, 0.5], zoom = 1}) => {
  const h = (w * CH) / CW;
  return (
    <div style={{position: 'absolute', width: w, height: h, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 60px rgba(0,0,0,0.18), 0 4px 10px rgba(0,0,0,0.12)', ...style}}>
      <Img src={staticFile('capa.webp')} style={{width: w, height: h, transformOrigin: `${focus[0] * 100}% ${focus[1] * 100}%`, transform: `scale(${zoom})`}} />
    </div>
  );
};

// 01 · F — "Você já viu a nova capa da The Economist para 2027?"
export const S1: React.FC = () => {
  const t = useT();
  const p = en(t, 0.1, 1.1);
  const push = 1 + 0.05 * prog(t, 0.2, BEATS[0].t1, (x) => x);
  const w = 600;
  const h = (w * CH) / CW;
  return (
    <Stage full push={push}>
      <Cover w={w} style={{left: 540 - w / 2, top: 540 - h / 2 + (1 - p) * 500, opacity: clamp01(p * 2), transform: `perspective(1600px) rotateX(${(1 - p) * 28}deg) rotate(${(1 - p) * -6}deg)`}} />
      <Svg>
        {/* "2027" do título da capa: x ≈ 455–575 / 608, y ≈ 70–125 / 812 */}
        <Ring cx={540 - w / 2 + (528 / CW) * w} cy={540 - h / 2 + (97 / CH) * h} rx={88} ry={46} t0={at('2027?') - 0.1} />
      </Svg>
    </Stage>
  );
};

// 02 · S — "Cara, olha a quantidade de coisa acontecendo aqui: guerras, crise econômica, inteligência artificial..."
export const S2: React.FC = () => {
  const t = useT();
  const t0 = BEATS[1].t0;
  const cols = [
    {x: 200, t: at('guerras,') - 0.1, label: 'GUERRAS', red: false},
    {x: 540, t: at('crise') - 0.1, label: 'CRISE', red: false},
    {x: 880, t: at('inteligência') - 0.1, label: '*IA', red: true},
  ];
  // "quantidade": pictogramas pequenos chovendo antes dos três grandes
  const swarm = Array.from({length: 14}, (_, i) => ({x: 90 + ((i * 137) % 900), y: 120 + ((i * 241) % 260), k: i % 4}));
  return (
    <Stage full={false}>
      <Svg>
        {swarm.map((s, i) => (
          <g key={i} opacity={1 - en(t, at('guerras,') - 0.3, 0.5)}>
            <Pop x={s.x} y={s.y} t0={t0 + 0.1 + i * 0.06} s={0.45}>{[<Tank key="a" />, <Person key="b" />, <Hourglass key="c" />, <Missile key="d" />][s.k]}</Pop>
          </g>
        ))}
        <Pop x={cols[0].x - 20} y={560} t0={cols[0].t} s={1.25}><Tank /></Pop>
        <Pop x={cols[0].x + 40} y={420} t0={cols[0].t + 0.12} s={0.9}><Missile /></Pop>
        <Pop x={cols[1].x} y={500} t0={cols[1].t} s={1.4}><ChartDown p={prog(t, cols[1].t + 0.2, 0.6, GLIDE)} /></Pop>
        <Pop x={cols[2].x} y={500} t0={cols[2].t} s={1.4}><Chip /></Pop>
      </Svg>
      {cols.map((c, i) => <Title key={i} text={c.label} x={c.x} y={760} t0={c.t + 0.1} size={96} />)}
    </Stage>
  );
};

// 03 · F — "Mas tem um detalhe que me chamou muita atenção."
export const S3: React.FC = () => {
  const t = useT();
  const t0 = BEATS[2].t0;
  const z = 1 + 1.9 * prog(t, t0 + 0.1, 1.4, GLIDE);
  const w = 820;
  const h = (w * CH) / CW;
  const p = en(t, t0, 0.6);
  // cérebro na capa ≈ (300, 452) / (608, 812)
  return (
    <Stage full>
      <div style={{position: 'absolute', left: 540 - 410, top: 540 - 470, width: 820, height: 940, overflow: 'hidden', borderRadius: 6, boxShadow: '0 30px 60px rgba(0,0,0,0.18)', opacity: p, transform: `scale(${0.9 + 0.1 * p})`}}>
        <Cover w={w} focus={[300 / CW, 452 / CH]} zoom={z} style={{left: 0, top: 470 - h * (452 / CH), boxShadow: 'none'}} />
      </div>
      <Svg>
        <Ring cx={540} cy={540} rx={260} ry={240} t0={at('detalhe') - 0.05} w={12} />
      </Svg>
    </Stage>
  );
};

// 04 · S — "No meio de tudo isso, a inteligência artificial aparece como uma das grandes forças que vão transformar o mundo."
export const S4: React.FC = () => {
  const t = useT();
  const t0 = BEATS[3].t0;
  const tF = at('forças');
  const tT = at('transformar');
  const spin = prog(t, tT, 1.6, GLIDE) * 60 + (t - t0) * 4;
  const icons = [Tank, Person, Hourglass, Missile, Person, ChartDown, Tank, Person, Hourglass, Missile, Person, ChartDown];
  const R = 380;
  return (
    <Stage full={false}>
      <Svg>
        <g transform={`rotate(${spin} 540 540)`}>
          <circle cx={540} cy={540} r={R + 70} fill="none" stroke={INK} strokeWidth={3} opacity={0.15 * en(t, t0)} />
          {icons.map((I, i) => {
            const a = (i / icons.length) * Math.PI * 2;
            const x = 540 + Math.cos(a) * R;
            const y = 540 + Math.sin(a) * R;
            return <Pop key={i} x={x} y={y} t0={t0 + i * 0.05} s={0.62} rot={-spin}><I /></Pop>;
          })}
        </g>
        {/* forças: raios vermelhos saindo do centro */}
        {Array.from({length: 16}, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const p = en(t, tF + (i % 4) * 0.04, 0.7);
          const r0 = 150;
          const r1 = 150 + 160 * p;
          return p > 0 ? <line key={i} x1={540 + Math.cos(a) * r0} y1={540 + Math.sin(a) * r0} x2={540 + Math.cos(a) * r1} y2={540 + Math.sin(a) * r1} stroke={RED} strokeWidth={8} strokeLinecap="round" /> : null;
        })}
        <Pop x={540} y={540} t0={at('inteligência', 1) - 0.1} s={1.6 + 0.08 * Math.sin(t * 4) * en(t, tF)}><Chip /></Pop>
      </Svg>
    </Stage>
  );
};

// 05 · F — "E sabe o que eu acho mais curioso? É que a gente ainda tá tentando entender o impacto que ela teve em 2026."
export const S5: React.FC = () => {
  const t = useT();
  const t0 = BEATS[4].t0;
  const tN = at('entender') - 0.1;
  const q = en(t, t0 + 0.05, 0.7) * (1 - en(t, tN - 0.3, 0.4));
  // barra que tenta carregar e engasga
  const tryP = (x: number) => Math.min(0.62, x * 0.7) + Math.sin(x * 9) * 0.02;
  const bp = clamp01(tryP(Math.max(0, t - tN)));
  const n = en(t, tN, 0.8);
  return (
    <Stage full>
      {q > 0 && <div style={{position: 'absolute', left: 540, top: 520, transform: `translate(-50%,-50%) scale(${0.5 + 0.5 * q}) rotate(${(1 - q) * 20}deg)`, fontFamily: HEAVY, fontSize: 620, color: RED, opacity: q, lineHeight: 1}}>?</div>}
      {n > 0 && (
        <>
          <div style={{position: 'absolute', left: 540, top: 470, transform: `translate(-50%,-50%) translateX(${(1 - n) * 260}px)`, opacity: n, filter: n < 0.97 ? `blur(${(1 - n) * 10}px)` : undefined, fontFamily: HEAVY, fontSize: 380, color: INK, lineHeight: 1, letterSpacing: '0.01em'}}>
            20<span style={{color: RED}}>26</span>
          </div>
          <div style={{position: 'absolute', left: 190, top: 760, width: 700, height: 26, background: 'rgba(17,17,17,0.08)', opacity: n}}>
            <div style={{width: `${bp * 100}%`, height: '100%', background: RED}} />
          </div>
          <div style={{position: 'absolute', left: 190, top: 800, fontFamily: HEAVY, fontSize: 54, color: DIM, opacity: en(t, at('impacto') - 0.1)}}>AINDA ENTENDENDO O IMPACTO</div>
        </>
      )}
    </Stage>
  );
};

// 06 · S — "Enquanto isso, a tecnologia continua avançando numa velocidade absurda."
export const S6: React.FC = () => {
  const t = useT();
  const t0 = BEATS[5].t0;
  const p = prog(t, t0 + 0.2, at('absurda.') - t0 + 0.2, (x) => x * x);
  const N = 60;
  const pts = Array.from({length: N + 1}, (_, i) => {
    const u = (i / N) * p;
    return [120 + u * 820, 900 - (Math.exp(u * 4.2) - 1) / (Math.exp(4.2) - 1) * 780] as [number, number];
  });
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
  const tip = pts[pts.length - 1];
  return (
    <Stage full={false}>
      <Svg>
        <path d="M100 120 L100 920 L980 920" fill="none" stroke={INK} strokeWidth={8} opacity={en(t, t0)} />
        {/* linhas de velocidade */}
        {Array.from({length: 7}, (_, i) => {
          const s = en(t, at('velocidade') + i * 0.05, 0.5);
          const y = 200 + i * 90;
          const x = 1080 - ((t * 900 + i * 230) % 1300);
          return s > 0 ? <line key={i} x1={x} y1={y} x2={x + 160} y2={y} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.18 * s} /> : null;
        })}
        <path d={d} fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        {p > 0 && <circle cx={tip[0]} cy={tip[1]} r={22} fill={RED} stroke={BG} strokeWidth={6} />}
      </Svg>
      <Title text="2026" x={240} y={850} t0={t0 + 0.2} size={80} />
      <Title text="*2027" x={820} y={110} t0={at('avançando') - 0.1} size={80} />
    </Stage>
  );
};

// 07 · F — "E trazendo isso pro mercado criativo..."
export const S7: React.FC = () => {
  const t = useT();
  const t0 = BEATS[6].t0;
  const tools = [Pen, Camera, Cursor, Bulb];
  return (
    <Stage full>
      <Svg>
        {tools.map((T, i) => <Pop key={i} x={180 + i * 240} y={420} t0={t0 + 0.05 + i * 0.1} s={1.35}><T /></Pop>)}
      </Svg>
      <Title text="MERCADO" x={540} y={700} t0={at('mercado') - 0.15} size={170} />
      <Title text="*CRIATIVO" x={540} y={860} t0={at('criativo...') - 0.15} size={170} />
    </Stage>
  );
};

// 08 · S — "Eu acredito que a gente tá entrando numa era em que saber executar vai deixar de ser o maior diferencial."
export const S8: React.FC = () => {
  const t = useT();
  const tX = at('executar') - 0.1;
  const tD = at('deixar');
  const strike = prog(t, tD, 0.45, GLIDE);
  const fade = en(t, at('diferencial.') - 0.1, 0.8);
  return (
    <Stage full={false}>
      <Title text="SABER" x={540} y={330} t0={at('saber') - 0.15} size={130} color={DIM} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.55 * fade}}>
        <Title text="EXECUTAR" x={540} y={560} t0={tX} size={250} />
      </div>
      <Svg>
        {strike > 0 && <line x1={90} y1={575} x2={90 + 900 * strike} y2={545} stroke={RED} strokeWidth={30} strokeLinecap="round" />}
      </Svg>
      <Title text="NÃO É MAIS O *DIFERENCIAL" x={540} y={820} t0={at('diferencial.') - 0.15} size={84} />
    </Stage>
  );
};

// 09 · F — "Porque, quando todo mundo consegue criar praticamente qualquer coisa..."
export const S9: React.FC = () => {
  const t = useT();
  const t0 = BEATS[8].t0;
  const tC = at('criar') - 0.1;
  const objs = [Pen, Camera, Cursor, Bulb];
  const cells = Array.from({length: 24}, (_, i) => ({c: i % 6, r: Math.floor(i / 6)}));
  return (
    <Stage full>
      <Svg>
        {cells.map(({c, r}, i) => {
          const x = 140 + c * 160;
          const y = 260 + r * 210;
          const O = objs[(i * 7) % 4];
          return (
            <g key={i}>
              <Pop x={x} y={y + 60} t0={t0 + 0.05 + (c + r) * 0.04} s={0.95}><Person /></Pop>
              <Pop x={x} y={y - 50} t0={tC + ((i * 5) % 24) * 0.035} s={0.42}><O /></Pop>
            </g>
          );
        })}
      </Svg>
    </Stage>
  );
};

// 10 · S — "O que passa a ter valor não é mais o que você consegue fazer."
export const S10: React.FC = () => {
  const t = useT();
  const t0 = BEATS[9].t0;
  const tilt = -14 * prog(t, at('não') - 0.1, 0.9, GLIDE) + Math.sin(t * 2) * 1.2;
  const a = (tilt * Math.PI) / 180;
  const L = 340;
  const lx = 540 - Math.cos(a) * L;
  const ly = 420 - Math.sin(a) * L;
  const rx = 540 + Math.cos(a) * L;
  const ry = 420 + Math.sin(a) * L;
  const e = en(t, t0, 0.8);
  const Plate: React.FC<{x: number; y: number; children?: React.ReactNode}> = ({x, y, children}) => (
    <g>
      <line x1={x} y1={y} x2={x - 90} y2={y + 170} stroke={INK} strokeWidth={4} />
      <line x1={x} y1={y} x2={x + 90} y2={y + 170} stroke={INK} strokeWidth={4} />
      <path d={`M${x - 120} ${y + 170} Q${x} ${y + 230} ${x + 120} ${y + 170} Z`} fill={INK} />
      <g transform={`translate(${x} ${y + 130})`}>{children}</g>
    </g>
  );
  return (
    <Stage full={false}>
      <Svg>
        <g opacity={e} transform={`translate(0 ${(1 - e) * 80})`}>
          <path d="M500 900 L580 900 L556 420 L524 420 Z" fill={INK} />
          <rect x={420} y={900} width={240} height={24} rx={8} fill={INK} />
          <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={INK} strokeWidth={16} strokeLinecap="round" />
          <circle cx={540} cy={420} r={22} fill={RED} />
          <Plate x={lx} y={ly}>
            <g transform="scale(0.6) translate(-70 0)"><Pen /></g>
            <g transform="scale(0.6) translate(80 0)"><Camera /></g>
          </Plate>
          <Plate x={rx} y={ry} />
        </g>
      </Svg>
      <div style={{position: 'absolute', left: lx, top: ly + 300, transform: 'translate(-50%,-50%)'}}>
        <Title text="FAZER" x={0} y={0} t0={at('fazer.') - 0.15} size={100} />
      </div>
    </Stage>
  );
};

// 11 · F — "É o que você decide criar."
export const S11: React.FC = () => {
  const t = useT();
  const t0 = BEATS[10].t0;
  const tD = at('decide') - 0.12;
  return (
    <Stage full>
      <Svg>
        {Array.from({length: 7}, (_, i) => {
          const x = 120 + i * 140;
          const mid = i === 3;
          return (
            <g key={i} opacity={mid ? 1 : 0.18}>
              <Pop x={x} y={300} t0={t0 + Math.abs(i - 3) * 0.04} s={mid ? 1.3 : 1}><Person c={mid ? RED : INK} /></Pop>
            </g>
          );
        })}
        <Pop x={540} y={150} t0={tD} s={0.9}><Bulb /></Pop>
      </Svg>
      <Title text="*DECIDIR" x={540} y={560} t0={tD} size={270} />
      <Title text="O QUE CRIAR" x={540} y={790} t0={at('criar', 1) - 0.15} size={130} />
    </Stage>
  );
};

// 12 · S — "E talvez essa seja a maior mudança que ainda tá por vir."
export const S12: React.FC = () => {
  const t = useT();
  const t0 = BEATS[11].t0;
  const p = en(t, t0, 1.0);
  const w = 360;
  const h = (w * CH) / CW;
  const arrow = prog(t, at('vir.') - 0.4, 0.6, GLIDE);
  return (
    <Stage full={false}>
      <Cover w={w} style={{left: 110, top: 540 - h / 2 + (1 - p) * 300, opacity: clamp01(p * 2), transform: `rotate(${-4 + (1 - p) * -8}deg)`}} />
      <Title text="A MAIOR" x={540} y={330} t0={at('maior', 1) - 0.15} size={130} align="left" />
      <Title text="*MUDANÇA" x={540} y={470} t0={at('mudança') - 0.15} size={130} align="left" />
      <Title text="AINDA TÁ" x={540} y={650} t0={at('ainda', 1) - 0.1} size={96} align="left" color={DIM} />
      <Title text="POR VIR" x={540} y={760} t0={at('por') - 0.1} size={96} align="left" color={DIM} />
      <Svg>
        {arrow > 0 && (
          <g>
            <line x1={540} y1={860} x2={540 + 400 * arrow} y2={860} stroke={RED} strokeWidth={16} strokeLinecap="round" />
            <path d={`M${560 + 400 * arrow} 860 L${520 + 400 * arrow} 830 L${520 + 400 * arrow} 890 Z`} fill={RED} />
          </g>
        )}
      </Svg>
    </Stage>
  );
};
