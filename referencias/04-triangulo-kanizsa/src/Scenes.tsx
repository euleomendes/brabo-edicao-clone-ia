// BLUEPRINT 04 · cenas. Cada batida desenha num palco 1080×1080 (Stage) — tela cheia ou metade de cima.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {at, BEATS, BLUE, clamp01, DIM, en, EXIT, GLIDE, Grow, IN, INK, Kanizsa, MONO, OUT, Pac, pacPath, prog, SERIF, slide, Stage, Tech, Title, triVerts, useT} from './core.tsx';

/** mostra a batida i e faz a saída nos últimos 15 frames (começa devagar, sai rápido) */
export const Batida: React.FC<{i: number; children: React.ReactNode}> = ({i, children}) => {
  const t = useT();
  const b = BEATS[i];
  if (t < b.t0 - 0.02 || t >= b.t1) return null;
  const q = i === BEATS.length - 1 ? 0 : EXIT(clamp01((t - (b.t1 - OUT)) / OUT));
  return <AbsoluteFill style={{opacity: 1 - q, transform: `translateX(${-q * 220}px)`, filter: q > 0 ? `blur(${q * 10}px)` : undefined}}>{children}</AbsoluteFill>;
};

const C = {cx: 540, cy: 560, R: 330};
const V = triVerts(C.cx, C.cy, C.R);
const pop = (t: number, t0: number) => en(t, t0);

// 01 · F — "Olha pra essa imagem aqui. Tá vendo esse triângulo branco no meio? Pois é…"
export const S1: React.FC = () => {
  const t = useT();
  const p: [number, number, number] = [pop(t, 0.25), pop(t, at('imagem') - 0.1), pop(t, at('aqui.') - 0.2)];
  const outline = en(t, at('vendo'));
  const glow = en(t, at('branco'), 0.8);
  const push = 1 + 0.07 * prog(t, 0.2, BEATS[0].t1, (x) => x);
  const mark = en(t, at('triângulo'));
  return (
    <Stage full push={push}>
      <Kanizsa {...C} p={p} outline={outline} glow={glow * 0.9} />
      <Tech text="FIG. 01 · OBSERVE O CENTRO" x={540} y={1000} t0={0.6} align="center" />
      {t > at('pois') - 0.1 && (
        <div style={{position: 'absolute', left: 540, top: 590, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * en(t, at('pois') - 0.1)})`, fontFamily: SERIF, fontSize: 200, color: BLUE, opacity: en(t, at('pois') - 0.1)}}>?</div>
      )}
    </Stage>
  );
};

// 02 · S — "ele não existe. E ninguém desenhou esse triângulo, pois não tem nenhuma linha ligando essas pontas."
export const S2: React.FC = () => {
  const t = useT();
  const tD = at('desenhou');
  const tN = at('nenhuma');
  const erase = en(t, tN, 0.6);
  const glow = 0.9 * (1 - en(t, at('existe.') - 0.2, 0.8));
  return (
    <Stage full={false}>
      <Kanizsa {...C} glow={glow} />
      <svg width={1080} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {V.map(([x, y], i) => {
          const [x2, y2] = V[(i + 1) % 3];
          return <Grow key={i} x1={x} y1={y} x2={x2} y2={y2} t0={tD + i * 0.12} w={5} dash="16 12" o={1 - erase} />;
        })}
        {/* X nos lados: não há linha */}
        {V.map(([x, y], i) => {
          const [x2, y2] = V[(i + 1) % 3];
          const mx = (x + x2) / 2;
          const my = (y + y2) / 2;
          const p = en(t, tN + 0.15 + i * 0.07);
          const s = 26 * p;
          return p > 0 ? <g key={`x${i}`} stroke={BLUE} strokeWidth={7} strokeLinecap="round"><line x1={mx - s} y1={my - s} x2={mx + s} y2={my + s} /><line x1={mx + s} y1={my - s} x2={mx - s} y2={my + s} /></g> : null;
        })}
        {/* pontas */}
        {V.map(([x, y], i) => {
          const p = en(t, at('pontas.') - 0.1 + i * 0.07);
          const dx = (C.cx - x) * 0.3;
          const dy = (C.cy - y) * 0.3;
          return p > 0 ? <circle key={`p${i}`} cx={x + dx} cy={y + dy} r={10 + 30 * p} fill="none" stroke={BLUE} strokeWidth={3} opacity={1 - p * 0.6} /> : null;
        })}
      </svg>
      <Tech text="LINHAS DESENHADAS: 0" x={540} y={1010} t0={tN + 0.3} align="center" size={30} color={BLUE} />
    </Stage>
  );
};

// 03 · F — "Mas, mesmo assim, seu cérebro consegue enxergar ele."
export const S3: React.FC = () => {
  const t = useT();
  const t0 = BEATS[2].t0;
  const tE = at('enxergar');
  const glow = en(t, tE, 0.8);
  const n = Math.round(100 * prog(t, tE, 1.0, GLIDE));
  return (
    <Stage full>
      <Kanizsa {...C} p={[pop(t, t0), pop(t, t0 + 0.07), pop(t, t0 + 0.13)]} outline={en(t, t0 + 0.2)} glow={glow} />
    </Stage>
  );
};

// 04 · S — "E isso acontece porque nosso cérebro não fica só recebendo informação dos olhos."
const Eye: React.FC<{x: number; y: number; p: number; look?: number}> = ({x, y, p, look = 0}) => (
  <g opacity={p} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * p})`}>
    <path d="M-120,0 Q0,-95 120,0 Q0,95 -120,0 Z" fill="none" stroke={INK} strokeWidth={7} />
    <circle cx={look * 18} cy={0} r={42} fill={INK} />
    <circle cx={look * 18 + 14} cy={-14} r={10} fill="#fff" />
  </g>
);
export const S4: React.FC = () => {
  const t = useT();
  const t0 = BEATS[3].t0;
  const tR = at('recebendo');
  const eye = pop(t, t0);
  const box = pop(t, at('cérebro', 1) - 0.1);
  const flow = prog(t, tR, 2.2, (x) => x);
  return (
    <Stage full={false}>
      <svg width={1080} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Eye x={250} y={520} p={eye} look={Math.sin(t * 2) * 0.6} />
        <Grow x1={400} y1={520} x2={690} y2={515} t0={tR - 0.3} w={4} dash="10 10" color={INK} o={0.5} />
        {flow > 0 && flow < 1 && [0, 0.25, 0.5, 0.75].map((o, i) => {
          const u = (flow * 3 + o) % 1;
          return <rect key={i} x={400 + u * 290 - 9} y={511} width={18} height={18} fill={BLUE} opacity={Math.sin(u * Math.PI)} />;
        })}
        <g opacity={box} transform={`translate(${(1 - box) * 120} 0)`}>
          <path d="M830,410 C790,370 720,390 718,445 C680,460 680,525 715,545 C705,600 770,630 805,600 C820,630 875,630 890,600 C935,625 990,590 975,540 C1010,515 1000,455 960,445 C960,395 900,370 860,400 Z" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M845,405 C835,460 860,500 840,560 C835,585 845,600 848,610 M760,470 C790,460 805,480 830,470 M880,470 C905,455 930,470 950,480 M760,540 C785,525 805,545 830,535 M865,540 C895,525 915,545 945,540" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
          <circle cx={850} cy={510} r={130 * (0.6 + 0.4 * clamp01((t - tR) / 0.4))} fill="none" stroke={BLUE} strokeWidth={3} opacity={flow > 0 && flow < 1 ? 0.5 * Math.abs(Math.sin(t * 5)) : 0} />
        </g>
      </svg>
      <Tech text="OLHOS" x={250} y={680} t0={t0 + 0.2} align="center" size={28} />
      <Tech text="CÉREBRO" x={830} y={520} t0={at('cérebro', 1)} align="center" size={30} color={INK} />
      <Tech text="ENTRADA" x={545} y={470} t0={tR} align="center" size={22} color={BLUE} />
    </Stage>
  );
};

// 05 · F — "Ele também tenta interpretar o que tá vendo e completar aquilo que parece estar faltando."
export const S5: React.FC = () => {
  const t = useT();
  const t0 = BEATS[4].t0;
  const tI = at('interpretar');
  const tC = at('completar');
  const tF = at('faltando.');
  const cy = 520;
  const R = 250;
  const arcs = [0, 1, 2, 3, 4, 5].map((k) => k * 60);
  const arc = (a0: number, a1: number) => {
    const r0 = (a0 * Math.PI) / 180;
    const r1 = (a1 * Math.PI) / 180;
    return `M${540 + R * Math.cos(r0)},${cy + R * Math.sin(r0)} A${R},${R} 0 0 1 ${540 + R * Math.cos(r1)},${cy + R * Math.sin(r1)}`;
  };
  const fill = en(t, tC, 1.2);
  return (
    <Stage full>
      <svg width={1080} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {arcs.map((a, i) => {
          const p = en(t, t0 + i * 0.05);
          return <path key={i} d={arc(a, a + 34 * p)} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="butt" />;
        })}
        {arcs.map((a, i) => {
          const p = en(t, tC + i * 0.08, 0.9);
          return p > 0 ? <path key={`f${i}`} d={arc(a + 34, a + 34 + 26 * p)} fill="none" stroke={BLUE} strokeWidth={22} /> : null;
        })}
        {/* lente "interpretando" */}
        {(() => {
          const p = en(t, tI);
          const a = (t - tI) * 2.4;
          if (p <= 0) return null;
          return <circle cx={540 + Math.cos(a) * R} cy={cy + Math.sin(a) * R} r={70 * p} fill="none" stroke={BLUE} strokeWidth={3} strokeDasharray="6 8" opacity={1 - fill} />;
        })()}
      </svg>
      <Tech text="1 · INTERPRETAR" x={110} y={900} t0={tI} size={30} color={INK} />
      <Tech text="2 · COMPLETAR" x={970} y={900} t0={tC} size={30} color={BLUE} align="right" />
      <Tech text="O QUE FALTA, O CÉREBRO PREENCHE" x={540} y={990} t0={tF - 0.2} size={24} align="center" />
    </Stage>
  );
};

// 06 · S — "Esse fenômeno é conhecido como contorno ilusório. E essa imagem é chamada de Triângulo de Kanizsa."
export const S6: React.FC = () => {
  const t = useT();
  const t0 = BEATS[5].t0;
  const tK = at('triângulo', 2);
  const k = en(t, tK - 0.3);
  return (
    <Stage full={false}>
      <Tech text="FENÔMENO" x={540} y={150} t0={t0 + 0.1} align="center" size={30} color={BLUE} />
      <Title text="contorno" x={540} y={300} t0={at('contorno')} size={170} />
      <Title text="ilusório" x={540} y={470} t0={at('ilusório.')} size={170} italic color={BLUE} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1080, opacity: k, transform: `translateY(${(1 - k) * 60}px)`}}>
        <svg width={1080} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
          <line x1={140} y1={600} x2={140 + 800 * k} y2={600} stroke={INK} strokeWidth={2} opacity={0.3} />
        </svg>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1080, transform: 'translate(-300px, 330px) scale(0.32)', transformOrigin: '540px 560px'}}>
          <Kanizsa {...C} p={[en(t, tK - 0.3), en(t, tK - 0.2), en(t, tK - 0.1)]} outline={en(t, tK)} glow={0.9} />
        </div>
      </div>
      <Title text="Triângulo de Kanizsa" x={340} y={790} t0={tK} size={92} align="left" />
      <Tech text="GAETANO KANIZSA · 1955" x={344} y={890} t0={at('kanizsa.') + 0.1} size={26} />
    </Stage>
  );
};

// 07 · F — "O mais interessante é que isso não acontece só com desenhos."
export const S7: React.FC = () => {
  const t = useT();
  const t0 = BEATS[6].t0;
  const tD = at('desenhos.');
  const sq = [[340, 360], [740, 360], [740, 760], [340, 760]] as const;
  const dirs = [45, 135, 225, 315];
  return (
    <Stage full>
      <svg width={1080} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {sq.map(([x, y], i) => <Pac key={i} x={x} y={y} r={110} dir={dirs[i]} mouth={90} p={en(t, t0 + 0.1 + i * 0.07)} />)}
        {sq.map(([x, y], i) => <Pac key={`b${i}`} x={x} y={y} r={110} dir={dirs[i]} mouth={90} p={en(t, t0 + 0.1 + i * 0.07)} />)}
      </svg>
      <Tech text="FIG. 02 · O MESMO TRUQUE, OUTRA FORMA" x={540} y={1000} t0={t0 + 0.3} align="center" />
    </Stage>
  );
};

// 08 · S — "É um dos princípios que ajudam a explicar por que conseguimos reconhecer formas,"
export const S8: React.FC = () => {
  const t = useT();
  const t0 = BEATS[7].t0;
  const tF = at('formas,');
  const R = 200;
  const close = en(t, tF, 0.9);
  return (
    <Stage full={false}>
      <Tech text="PSICOLOGIA DA GESTALT" x={540} y={140} t0={t0} align="center" size={30} color={BLUE} />
      <Title text="fechamento" x={540} y={260} t0={at('princípios')} size={140} italic />
      <svg width={1080} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 12}, (_, i) => {
          const a0 = (i * 30 * Math.PI) / 180;
          const len = 14 + 16 * close;
          const a1 = ((i * 30 + len) * Math.PI) / 180;
          const p = en(t, t0 + 0.2 + i * 0.03);
          return p > 0 ? <path key={i} d={`M${540 + R * Math.cos(a0)},${640 + R * Math.sin(a0)} A${R},${R} 0 0 1 ${540 + R * Math.cos(a1)},${640 + R * Math.sin(a1)}`} fill="none" stroke={close > 0.98 ? BLUE : INK} strokeWidth={18} opacity={p} /> : null;
        })}
      </svg>
      <Tech text="12 PEDAÇOS → 1 CÍRCULO" x={540} y={920} t0={tF} align="center" size={28} color={INK} />
    </Stage>
  );
};

// 09 · F — "símbolos e até logotipos usando pouquíssima informação visual."
// marcas famosas só em pedaços de contorno: mesmo assim a gente reconhece
const LOGOS: {d: string; w: number}[] = [
  {d: 'M30,190 C40,235 90,240 150,205 L275,120 L130,195 C90,215 60,212 58,185 C57,170 66,152 82,135 C45,155 25,172 30,190 Z', w: 9}, // swoosh
  {d: 'M20,215 L70,187 L95,232 L30,232 Z M78,166 L128,137 L183,232 L117,232 Z M135,114 L183,85 L269,232 L203,232 Z', w: 9}, // três listras
  {d: 'M45,150 A70,70 0 1 1 185,150 A70,70 0 1 1 45,150 Z M115,150 A70,70 0 1 1 255,150 A70,70 0 1 1 115,150 Z', w: 9}, // dois círculos
  {d: 'M50,245 C50,40 112,40 150,205 C188,40 250,40 250,245', w: 26}, // arcos
];
export const S9: React.FC = () => {
  const t = useT();
  const t0 = BEATS[8].t0;
  const tL = at('logotipos');
  const tP = at('pouquíssima');
  const less = prog(t, tP, 1.2, GLIDE); // cada vez menos informação
  const on = 80 - 30 * less;
  const off = 14 + 26 * less;
  return (
    <Stage full>
      {LOGOS.map((L, i) => {
        const tt = (i < 2 ? t0 : tL - 0.15) + (i % 2) * (2 / 30) * 3;
        const p = en(t, tt);
        const x = i % 2 === 0 ? 110 : 590;
        const y = i < 2 ? 70 : 560;
        if (p <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 380, height: 380, background: '#fff', borderRadius: 30, boxShadow: '0 30px 60px rgba(0,0,0,0.07)', opacity: clamp01((t - tt) / 0.3), transform: `translateX(${(1 - p) * 240}px)`}}>
            <svg width={380} height={380} viewBox="15 25 270 270">
              <path d={L.d} fill="none" stroke={INK} strokeWidth={L.w} strokeLinejoin="round" pathLength={1000} strokeDasharray={`${on} ${off}`} strokeDashoffset={-(t - tt) * 40 - 1000 * (1 - p)} />
            </svg>
          </div>
        );
      })}
    </Stage>
  );
};


// 10 · S — "E pensa comigo… Se o nosso cérebro já consegue completar uma imagem que nem existe…"
export const S10: React.FC = () => {
  const t = useT();
  const t0 = BEATS[9].t0;
  const tN = at('nem');
  const rot = (t - t0) * 6;
  return (
    <Stage full={false}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1080, transform: `rotate(${rot}deg)`, transformOrigin: '540px 560px'}}>
        <Kanizsa {...C} p={[pop(t, t0), pop(t, t0 + 0.07), pop(t, t0 + 0.13)]} outline={en(t, t0 + 0.2)} glow={en(t, at('completar', 1), 0.8)} />
      </div>
    </Stage>
  );
};

// 11 · F — "Imagina o poder que o design tem de sugerir coisas sem precisar mostrar tudo."
export const S11: React.FC = () => {
  const t = useT();
  const t0 = BEATS[10].t0;
  const tS = at('sugerir');
  const tM = at('mostrar');
  const strike = en(t, at('tudo.') - 0.1, 0.6);
  // seta feita só de espaço negativo entre dois blocos pretos
  const p = en(t, t0);
  return (
    <Stage full>
      <div style={{position: 'absolute', left: 140, top: 120, width: 800, height: 440, overflow: 'hidden', borderRadius: 30, background: INK, opacity: clamp01((t - t0) / 0.3), transform: `translateX(${(1 - p) * 220}px)`}}>
        <svg width={800} height={440}>
          <path d={`M0,0 H800 V440 H0 Z M180,170 H470 V90 L640,220 L470,350 V270 H180 Z`} fill={INK} fillRule="evenodd" />
          <path d="M180,170 H470 V90 L640,220 L470,350 V270 H180 Z" fill="#fff" opacity={en(t, at('design') - 0.1)} />
        </svg>
      </div>
      <Title text="sugerir" x={540} y={720} t0={tS} size={170} italic color={BLUE} />
      {t > tM - 0.1 && (
        <div style={{position: 'absolute', left: 540, top: 880, transform: 'translate(-50%,-50%)', fontFamily: SERIF, fontSize: 110, color: INK, whiteSpace: 'nowrap', ...slide(t, tM - 0.1)}}>
          mostrar tudo
          <div style={{position: 'absolute', left: -10, top: '54%', height: 8, width: `${strike * 104}%`, background: BLUE}} />
        </div>
      )}
    </Stage>
  );
};

// 12 · S — "E o mais doido é que talvez seu cérebro pensou que existia uma pessoa aqui falando, mas é o meu clone…"
export const S12: React.FC = () => {
  const t = useT();
  const t0 = BEATS[11].t0;
  const tP = at('pessoa');
  const tC = at('clone');
  const c = en(t, tC - 0.1);
  return (
    <>
      <Stage full={false}>
        <Kanizsa {...C} p={[pop(t, t0), pop(t, t0 + 0.07), pop(t, t0 + 0.13)]} outline={en(t, t0 + 0.2)} glow={0.9} />
        <svg width={1080} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
          <Grow x1={540} y1={760} x2={540} y2={1180} t0={tP - 0.2} w={4} dash="10 10" />
        </svg>
      </Stage>
      {/* moldura de mira sobre o rosto do clone */}
      {(() => {
        const p = en(t, tP - 0.1);
        if (p <= 0) return null;
        const x0 = 290;
        const y0 = 1080;
        const w = 500;
        const h = 560;
        const k = 46;
        const g = (1 - p) * 60;
        return (
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <g stroke={c > 0 ? BLUE : '#fff'} strokeWidth={6} fill="none" opacity={p}>
              <path d={`M${x0 - g},${y0 - g + k} V${y0 - g} H${x0 - g + k}`} />
              <path d={`M${x0 + w + g - k},${y0 - g} H${x0 + w + g} V${y0 - g + k}`} />
              <path d={`M${x0 - g},${y0 + h + g - k} V${y0 + h + g} H${x0 - g + k}`} />
              <path d={`M${x0 + w + g - k},${y0 + h + g} H${x0 + w + g} V${y0 + h + g - k}`} />
            </g>
            {c > 0 && <rect x={x0} y={y0 + ((t - tC) * 0.8 % 1) * h} width={w} height={3} fill={BLUE} opacity={0.8} />}
          </svg>
        );
      })()}
      <div style={{position: 'absolute', left: 540, top: 1040, transform: 'translate(-50%,-50%)', fontFamily: MONO, fontSize: 28, letterSpacing: '0.14em', color: '#fff', background: c > 0 ? BLUE : INK, padding: '10px 22px', whiteSpace: 'nowrap', ...slide(t, tP)}}>
        {c > 0 ? 'CLONE · IA' : 'PESSOA?'}
      </div>
    </>
  );
};

// 13 · F — fechamento
export const S13: React.FC = () => {
  const t = useT();
  const t0 = BEATS[12].t0;
  return (
    <Stage full>
      <Kanizsa {...C} p={[pop(t, t0), pop(t, t0 + 0.07), pop(t, t0 + 0.13)]} outline={en(t, t0 + 0.2)} glow={en(t, t0 + 0.4)} />
      <Tech text="TRIÂNGULO DE KANIZSA · CONTORNO ILUSÓRIO" x={540} y={1000} t0={t0 + 0.5} align="center" size={24} color={INK} />
    </Stage>
  );
};

export {IN};
