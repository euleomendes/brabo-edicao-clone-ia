// Efeitos sonoros (foley real, biblioteca ../biblioteca-sfx, créditos em CREDITOS-SFX.txt).
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CUT, FPS, w} from './core.tsx';

type Cue = {s: string; t: number; v: number};
const WHOOSH = ['whoosh1', 'whoosh3', 'whoosh4', 'whoosh2'];

export const CUES: Cue[] = [
  ...CUT.slice(1).map((c, i) => ({s: WHOOSH[i % WHOOSH.length], t: c - 0.12, v: 0.32})),

  // 01 · hook: dados marcados, sites
  {s: 'impacto', t: 0.0, v: 0.5},
  {s: 'papel', t: 0.05, v: 0.35},
  {s: 'caneta', t: w(1) - 0.1, v: 0.42},
  {s: 'caneta', t: w(2) - 0.1, v: 0.38},
  {s: 'caneta', t: w(5) - 0.1, v: 0.38},
  ...[0, 1, 2, 3, 4, 5].map((i) => ({s: i % 2 ? 'pop2' : 'pop1', t: w(10) - 0.1 + i * 0.09, v: 0.28})),

  // 02 · IA
  {s: 'pop1', t: CUT[1] - 0.05, v: 0.4},
  {s: 'papel2', t: CUT[1] + 0.1, v: 0.4},
  {s: 'caneta', t: w(22) - 0.05, v: 0.35},

  // 03 · ferramenta grátis
  {s: 'papel', t: CUT[2] + 0.05, v: 0.4},
  {s: 'carimbo', t: w(30) - 0.02, v: 0.5},
  {s: 'impacto', t: w(32) - 0.05, v: 0.4},

  // 04 · Claude Code / Codex
  {s: 'papel2', t: CUT[3] + 0.05, v: 0.35},
  {s: 'vidro', t: w(40) - 0.05, v: 0.35},
  {s: 'vidro', t: w(43) - 0.05, v: 0.32},
  {s: 'teclado', t: w(45) - 0.05, v: 0.25},

  // 05 · proteger / encontrar
  {s: 'papel', t: CUT[4] + 0.05, v: 0.35},
  {s: 'pop2', t: w(55) - 0.15, v: 0.4},
  {s: 'papel2', t: w(61) - 0.15, v: 0.4},
  {s: 'caneta', t: w(64) - 0.05, v: 0.35},

  // 06 · pedidos, respostas, verificação
  {s: 'papel', t: CUT[5] + 0.05, v: 0.35},
  {s: 'pagina', t: w(74) - 0.1, v: 0.45},
  {s: 'pagina', t: w(79) - 0.1, v: 0.45},
  {s: 'papel2', t: w(84) - 0.15, v: 0.4},
  {s: 'vidro', t: w(84) - 0.02, v: 0.35},

  // 07 · LGPD
  {s: 'pagina', t: CUT[6] + 0.05, v: 0.45},
  {s: 'papel2', t: w(91) - 0.15, v: 0.35},
  {s: 'papel2', t: w(97) - 0.15, v: 0.35},
  {s: 'caneta', t: w(99) - 0.05, v: 0.4},
  {s: 'impacto', t: w(99) - 0.05, v: 0.35},

  // 08 · atenção
  {s: 'pop2', t: CUT[7] - 0.05, v: 0.45},
  {s: 'impacto', t: w(109) - 0.05, v: 0.4},
  {s: 'papel', t: w(116) - 0.15, v: 0.4},
  {s: 'clique', t: w(122) - 0.05, v: 0.45},

  // 09 · código aberto / custos
  {s: 'papel2', t: CUT[8] + 0.05, v: 0.35},
  {s: 'papel', t: w(128) - 0.15, v: 0.35},
  {s: 'pop1', t: w(133) - 0.1, v: 0.35},
  {s: 'moeda', t: w(137) - 0.15, v: 0.5},

  // 10 · comenta SUMIR
  {s: 'pop1', t: CUT[9] + 0.05, v: 0.35},
  {s: 'teclado', t: w(143) - 0.05, v: 0.35},
  {s: 'clique', t: w(143, 'e'), v: 0.45},
  {s: 'papel2', t: w(148) - 0.2, v: 0.35},

  // 11 · removido + segue
  {s: 'carimbo', t: CUT[10] + 0.35, v: 0.5},
  {s: 'pop2', t: w(150) - 0.2, v: 0.35},
  {s: 'clique2', t: w(152) - 0.1, v: 0.55},
  {s: 'sino', t: w(152) + 0.05, v: 0.35},
  {s: 'clique', t: CUT[10] + 0.6, v: 0.45}, // cadeado fecha
];

export const Sfx: React.FC = () => (
  <>
    {CUES.map((c, i) => (
      <Sequence key={i} from={Math.max(0, Math.round(c.t * FPS))} layout="none">
        <Audio src={staticFile(`sfx/${c.s}.wav`)} volume={c.v} />
      </Sequence>
    ))}
  </>
);
