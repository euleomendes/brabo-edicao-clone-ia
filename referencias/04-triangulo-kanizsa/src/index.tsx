// BLUEPRINT 04 · "Triângulo de Kanizsa" — vertical 1080×1920 · 30 fps
// 6 s de motion em tela cheia → alterna tela dividida (clone embaixo) e tela cheia a cada ~3–5 s. Entradas 30f, saídas 15f.
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, Sequence, continueRender, delayRender, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {BEATS, BG, BLUE, Carimbo, cloneAt, DURATION, FPS, fullAt, Fundo, Grade, Grao, H, HALF, HAND, Legenda, MONO, OFF, SERIF, VOICE_END, W} from './core.tsx';
import {Batida, S1, S10, S11, S12, S2, S3, S4, S5, S6, S7, S8, S9} from './Scenes.tsx';

export const CLONE_N = 1675;
const TITULOS = ['A IMAGEM', 'NÃO EXISTE', 'PERCEPÇÃO', 'OLHO × CÉREBRO', 'COMPLETAR', 'O NOME', 'OUTRAS FORMAS', 'GESTALT', 'SÍMBOLOS', 'PENSA COMIGO', 'DESIGN', 'O CLONE', 'FIM'];
const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];

const useFontsReady = () => {
  const [ready, setReady] = React.useState(false);
  const [handle] = React.useState(() => delayRender('fontes'));
  React.useEffect(() => {
    Promise.all([document.fonts.load(`400 40px "${SERIF}"`), document.fonts.load(`italic 400 40px "${SERIF}"`), document.fonts.load(`700 40px "${HAND}"`), document.fonts.load(`400 20px "${MONO}"`)]).then(() => {
      setReady(true);
      continueRender(handle);
    });
  }, [handle]);
  return ready;
};

const Clone: React.FC<{t: number}> = ({t}) => {
  const v = cloneAt(t);
  if (v <= 0.001) return null;
  const n = Math.max(1, Math.min(CLONE_N, Math.round((t - OFF) * FPS) + 1));
  return (
    <div style={{position: 'absolute', left: 0, top: HALF + (1 - v) * 420, width: W, height: HALF, overflow: 'hidden', opacity: Math.min(1, v * 1.6), background: '#111'}}>
      <Img src={staticFile(`clone/${String(n).padStart(4, '0')}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, background: 'linear-gradient(0deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 100%)'}} />
    </div>
  );
};

const Main: React.FC = () => {
  const ready = useFontsReady();
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const full = fullAt(t);
  const panelH = HALF + (H - HALF) * full;
  const k = Math.max(0, BEATS.findIndex((b) => t >= b.t0 && t < b.t1));
  const fim = Math.min(1, Math.max(0, (t - (DURATION - 0.2)) / 0.2));
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <Fundo t={t} />
      <Grade t={t} h={panelH} />
      <Clone t={t} />
      {ready && (
        <>
          {SCENES.map((S, i) => <Batida key={i} i={i}><S /></Batida>)}
          {t < VOICE_END + 0.5 && <Legenda t={t} y={full ? H - 400 : 885} />}
        </>
      )}
      <Grao frame={frame} />
      <AbsoluteFill style={{background: '#000', opacity: fim}} />
      <Sequence from={Math.round(OFF * FPS)}><Audio src={staticFile('narracao.mp3')} volume={1} /></Sequence>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="Blueprint04" component={Main} durationInFrames={Math.round(DURATION * FPS)} fps={FPS} width={W} height={H} />);
