// GOOGLE AI PLUS GRÁTIS PARA ESTUDANTES — vertical 1080×1920 · 30 fps · papel/tinta/azul
// O "clone" aqui é o vídeo gravado de verdade (public/clone/*.jpg, extraído de public/original.mp4).
import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, continueRender, delayRender, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {BG, cloneAt, DURATION, FPS, fullAt, Fundo, Grade, Grao, H, HALF, HEAVY, Legenda, OFF, SERIF, VOICE_END, W} from './core.tsx';
import {Sfx} from './sfx.tsx';
import {Batida, S1, S10, S11, S12, S3, S4, S5, S6, S7, S8, S9} from './Scenes.tsx';

export const CLONE_N = 1572;
const SCENES = [S1, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];

const useFontsReady = () => {
  const [ready, setReady] = React.useState(false);
  const [handle] = React.useState(() => delayRender('fontes'));
  React.useEffect(() => {
    Promise.all([document.fonts.load(`400 40px "${SERIF}"`), document.fonts.load(`italic 400 40px "${SERIF}"`), document.fonts.load(`400 40px "${HEAVY}"`)]).then(() => {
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
    <div style={{position: 'absolute', left: 0, top: HALF, width: W, height: HALF, overflow: 'hidden', background: '#111'}}>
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
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <Fundo t={t} />
      <Grade t={t} h={panelH} />
      {ready && SCENES.map((S, i) => <Batida key={i} i={i}><S /></Batida>)}
      <Clone t={t} />
      {ready && t < VOICE_END + 0.5 && <Legenda t={t} y={full ? H - 400 : 885} />}
      <Grao frame={frame} />
      <Audio src={staticFile('narracao.mp3')} volume={1} />
      <Sfx />
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="GoogleAIPlus" component={Main} durationInFrames={Math.round(DURATION * FPS)} fps={FPS} width={W} height={H} />);
