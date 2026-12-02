// Efeitos sonoros (foley real, biblioteca ../biblioteca-sfx, créditos em CREDITOS.csv).
// Cada efeito nasce no mesmo instante do elemento visual que ele acompanha. Volume baixo: a voz manda.
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CUT, FPS, w} from './core.tsx';

type Cue = {s: string; t: number; v: number};

const WHOOSH = ['whoosh1', 'whoosh3', 'whoosh4', 'whoosh2'];

export const CUES: Cue[] = [
  // transições entre batidas
  ...CUT.slice(1).map((c, i) => ({s: WHOOSH[i % WHOOSH.length], t: c - 0.12, v: 0.32})),

  // 01 · hook
  {s: 'papel', t: 0.0, v: 0.4},
  {s: 'pop1', t: w(3) - 0.2, v: 0.45}, //            capelo
  {s: 'caneta', t: w(9) - 0.1, v: 0.45}, //          círculo no "1 ano grátis"
  {s: 'impacto', t: w(9) - 0.05, v: 0.5}, //         1 ANO GRÁTIS
  {s: 'tique', t: w(17) - 0.25, v: 0.35}, //         ampulheta / prazo

  // 02 · calendário
  {s: 'pagina', t: CUT[1] + 0.05, v: 0.5},
  {s: 'caneta', t: w(23) + 0.2, v: 0.45}, //         círculo no 31

  // 03 · carteirinha + chave
  {s: 'papel2', t: CUT[2], v: 0.4},
  {s: 'vidro', t: w(26) - 0.05, v: 0.4}, //          ✓ elegível
  {s: 'clique', t: w(28) - 0.05, v: 0.55}, //        chave liga em "ativar"

  // 04 · AI Plus · 12 meses
  {s: 'pop2', t: CUT[3] + 0.05, v: 0.35},
  {s: 'pop1', t: w(32), v: 0.25},
  {s: 'vidro', t: w(36) - 0.1, v: 0.3},
  {s: 'impacto', t: w(36) - 0.05, v: 0.45}, //       12 MESES

  // 05 · ferramentas → NotebookLM
  {s: 'pop1', t: w(41) - 0.05, v: 0.3},
  {s: 'pop2', t: w(41) + 0.05, v: 0.3},
  {s: 'pop1', t: w(41) + 0.15, v: 0.3},
  {s: 'papel', t: w(48) - 0.1, v: 0.4}, //           logo oficial
  {s: 'impacto', t: w(48) - 0.05, v: 0.4},

  // 06 · PDF entra na ferramenta
  {s: 'pop2', t: w(53) - 0.15, v: 0.4},
  {s: 'papel', t: w(56) - 0.1, v: 0.45},
  {s: 'vidro', t: w(60) - 0.05, v: 0.45}, //         TRANSFORMA
  {s: 'impacto', t: w(60) - 0.05, v: 0.4},

  // 07 · resumos / vídeos / slides / quizzes
  ...[64, 65, 67, 70].map((i) => ({s: 'papel2', t: w(i) - 0.12, v: 0.4})),
  {s: 'caneta', t: w(72), v: 0.4}, //                ✓ no quiz

  // 08 · chat com fontes
  {s: 'pop1', t: w(81) - 0.1, v: 0.35},
  {s: 'teclado', t: w(86), v: 0.22},
  {s: 'vidro', t: w(96) - 0.15, v: 0.35},
  {s: 'vidro', t: w(96) - 0.03, v: 0.3},

  // 09 · seu ritmo
  {s: 'whoosh3', t: w(104) - 0.1, v: 0.3},
  {s: 'impacto', t: w(108) - 0.1, v: 0.4},

  // 10 · atenção: matrícula e cobrança
  {s: 'pop2', t: w(112) - 0.15, v: 0.4},
  {s: 'papel2', t: w(115) - 0.1, v: 0.35},
  {s: 'carimbo', t: w(118) + 0.05, v: 0.5},
  {s: 'moeda', t: w(122) - 0.1, v: 0.5},

  // 11 · compartilhe / segue
  {s: 'pop1', t: w(128) - 0.15, v: 0.4},
  {s: 'whoosh4', t: w(131) - 0.1, v: 0.3},
  {s: 'pop2', t: w(132) - 0.05, v: 0.4},
  {s: 'clique2', t: w(139) - 0.1, v: 0.55},
  {s: 'sino', t: w(139) + 0.05, v: 0.35},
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
