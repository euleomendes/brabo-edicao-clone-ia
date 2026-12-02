---
name: brabo-edicao-clone-ia
description: Edição dinâmica de vídeo vertical (Reels/TikTok/Shorts) em Remotion: tela cheia e dividida, legenda palavra a palavra, imagens reais e efeitos sonoros no tempo da fala. Funciona com o vídeo que o usuário gravou ("edite este vídeo") ou com clone de IA (voz ElevenLabs + avatar HeyGen, "narre esse roteiro com meu clone"). Serve para Claude e Codex.
---

# Brabo · Edição dinâmica com clone de IA

Método da Brabo Space para transformar **um roteiro** em **um vídeo vertical editado** com a sua voz e o seu clone. Você é o editor. O usuário é o diretor: ele aprova, aponta o que mudar e você entrega a próxima versão.

## Antes de começar: o que você precisa ter

| Item | Onde vem | Obrigatório |
|---|---|---|
| Roteiro (texto exato da fala) | usuário | sim |
| `VOICE_ID` da voz clonada | ElevenLabs → My Voices | sim (ou usar a voz do HeyGen) |
| `AVATAR_ID` do clone | HeyGen → Avatars / Digital Twin | sim |
| Direção visual (cores, referência, imagem) | usuário | recomendado |
| Conector/MCP do ElevenLabs e do HeyGen (Claude ou Codex) | ver `references/conexoes.md` | só no fluxo com clone |
| Node.js + Remotion + ffmpeg na máquina | ver `LEIA-ME.md` | para renderizar |

Se faltar o `VOICE_ID` ou o `AVATAR_ID`, pergunte uma vez. Se o usuário pedir pra salvar, guarde na memória do projeto (Claude) ou no `AGENTS.md` do projeto (Codex) para nunca mais perguntar. **Nunca** escreva chaves de API em arquivos do projeto.

## O pipeline (sempre nesta ordem)

```
roteiro → 1 voz (ElevenLabs) → 2 tempos das palavras → 3 clone (HeyGen)
        → 4 decupagem → 5 edição (Remotion) → 6 acabamento → 7 v1 → direção → v2…
```

### 1 · Voz
- Gere a narração com o `VOICE_ID` do usuário, modelo multilíngue, **sem mudar uma palavra do roteiro**.
- Salve em `public/narracao.mp3`.
- Por que não a voz do HeyGen? A voz do ElevenLabs sai mais natural e o áudio pronto dá o tempo exato de cada palavra. Se o usuário preferir só HeyGen, pule para o passo 3 com `script` em vez de áudio e transcreva o áudio do vídeo depois.

### 2 · Tempos das palavras
- Transcreva a narração com timestamps por palavra (ElevenLabs Scribe ou Whisper).
- Salve o bruto em `words-raw.json` e gere `src/words.ts`: `export const WORDS = [{t, s, e}, ...]`.
- Confira que o texto transcrito bate com o roteiro. Corrija grafias (nomes, marcas, números) no `t`, mantendo `s` e `e`.

### 3 · Clone
- Crie o vídeo do avatar no HeyGen usando **o mesmo áudio** (`audioUrl`) — o lipsync fica perfeito e a duração é idêntica à narração.
- Mande junto um **prompt de direção** para a fala ficar viva. Exemplo: `fala animada e expressiva, olhando pra câmera, gestos naturais nos pontos de ênfase, sem exagero`.
- Baixe para `public/clone.mp4`. Extraia frames para render estável:
  ```
  ffmpeg -i public/clone.mp4 -vf "fps=30,crop=LARG:ALT:X:Y,scale=1080:960" -q:v 3 public/clone/%04d.jpg
  ```
  Ajuste o `crop` para enquadrar rosto e ombros numa janela 9:8 (metade de baixo da tela).

### 4 · Decupagem (pense antes de codar)
Leia o roteiro e divida em **batidas** (8 a 14 para ~50 s). Cada batida começa numa **palavra** da fala e tem:
- **modo**: `F` (tela cheia, só motion) ou `S` (dividida: motion em cima, clone embaixo). Alterne F/S.
- **ideia visual**: uma imagem que *explica* a frase (não decora). Ilustração, número, comparação, metáfora.
- **título**: no máximo 3 palavras, só quando reforça. A legenda já mostra a fala inteira.

Monte a tabela antes do código e mostre ao usuário se ele pediu pra aprovar o plano.

### 5 · Edição em Remotion
Use os projetos de `referencias/` como ponto de partida (copie a pasta inteira e troque conteúdo). A arquitetura:

- `src/words.ts` — palavras com tempo.
- `src/core.tsx` — paleta, `at(palavra, n)` (tempo da n-ésima ocorrência + OFFSET), lista `CUT` com o início de cada batida, `FULL` (F/S), `Stage` (palco 1080×1080 que muda de posição/escala entre F e S), `Title`, `Legenda`, fundo, grade, grão.
- `src/Scenes.tsx` — uma cena por batida, tudo cronometrado por `at('palavra')`.
- `src/index.tsx` — composição 1080×1920 @ 30 fps: fundo → cenas → clone (metade de baixo, só em S) → legenda → grão → áudio.

Regras de motion (inegociáveis):
- **Tudo sincronizado à fala.** Nada entra "no meio do nada": cada elemento nasce em `at('palavra')`.
- **Entrada 30 frames, saída 15 frames** (começa devagar, sai rápido). Curva de entrada `bezier(0.12, 0.85, 0.2, 1)`.
- **Palavras do título entram uma a uma**, da direita, com stagger de 1–2 frames e blur que some.
- **Legenda**: a fala inteira, palavra a palavra, no máximo 2 linhas; palavras-chave em destaque (cor de acento + itálico). Em F fica embaixo; em S fica logo acima do clone.
- **Nunca tela vazia.** A próxima batida entra antes da anterior terminar de sair.
- **Fundo vivo**: gradiente que respira + grade sutil + grão.
- **Paleta curta**: fundo, tinta e **um** acento. O acento aparece só no que importa.
- **Sem textinhos técnicos, rótulos decorativos ou linhas divisórias.** Se não ensina, sai.
- O roteiro tem que **ensinar**: a imagem precisa deixar a frase mais clara do que o áudio sozinho.

### 6 · Acabamento
```
npx remotion render src/index.tsx <Composicao> out/raw.mp4
ffmpeg -i out/raw.mp4 -vf "noise=alls=7:allf=t+u" -af "loudnorm=I=-15:TP=-1.5" -c:v libx264 -crf 17 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k out/v1.mp4
```

### 7 · Revisão antes de entregar
- Gere uma folha de contato (1 frame por batida) e olhe: algo vazando da tela? Legenda em cima de ilustração? Título cortado?
- Confira 3 ou 4 sincronismos críticos (palavra-chave × entrada do elemento).
- Diga ao usuário **o que conferiu e o que não conferiu**.

## Direção: o loop com o usuário
Entregue a v1 e pergunte o que ajustar. Traduza feedback vago em mudança concreta ("tá rápido" → aumentar o tempo de leitura daquela batida). Cada ajuste vira v2, v3… **nunca sobrescreva** uma versão entregue. Quando um feedback valer para todos os vídeos, sugira registrar como regra nesta skill.

## Funciona no Claude, no Codex e no ChatGPT
A skill é só texto e código, sem nada exclusivo de uma IA. O que muda é onde ela fica instalada e como cada uma acessa as ferramentas.

| | Claude (Code / app) | Codex (CLI / app / IDE) | ChatGPT |
|---|---|---|---|
| Onde instalar | `.claude/skills/` ou `~/.claude/skills/` | `.agents/skills/` no projeto ou `~/.codex/skills/` | instruções do Projeto (`INSTRUCOES-CHATGPT.md`) |
| Roda Remotion e ffmpeg | sim, no terminal | sim, no terminal (precisa de acesso à rede na 1ª instalação do Remotion) | não: renderize na sua máquina |
| Vê imagens (folha de contato) | sim, lendo o PNG | sim, com a ferramenta de imagem | sim, se você enviar o PNG |
| ElevenLabs / HeyGen | conectores ou MCP | MCP em `~/.codex/config.toml` | pelos sites |
| Memória de IDs e preferências | memória do projeto | `AGENTS.md` do projeto | instruções do Projeto |

No Codex, se a skill não aparecer na lista, copie `codex/AGENTS.md` para a raiz do projeto: ele manda o Codex ler este `SKILL.md` antes de editar. Detalhes em `LEIA-ME.md` e `references/conexoes.md`.

Regras para qualquer IA:
- Rode os comandos longos de render em primeiro plano, com tempo limite alto (10 min), ou em segundo plano conferindo o arquivo final.
- Confira as imagens você mesmo, gerando a folha de contato em PNG e abrindo-a. Não peça ao usuário para conferir o que você pode ver.
- Nunca grave chaves de API em arquivos do projeto, em `AGENTS.md` ou na memória.

## Arquivos
- `references/conexoes.md` — como conectar ElevenLabs e HeyGen no Claude e no Codex (e alternativas).
- `codex/AGENTS.md` — modelo para a raiz do projeto, para o Codex seguir a skill.
- `references/decupagem.md` — como pensar as batidas + exemplo real.
- `references/feedbacks.md` — regras que nasceram de feedback de vídeos aprovados.
- `referencias/04-triangulo-kanizsa` e `referencias/05-economist-2027` — projetos completos.
- `referencias/06-google-ai-plus-video-gravado` — vídeo gravado pelo usuário (sem clone), imagens reais e efeitos sonoros. É o melhor ponto de partida quando o usuário manda o próprio vídeo.
- `referencias/07-remover-dados-hook-grande` — vídeo gravado com hook escrito grande no frame 0, emoji temático e transparência entre as informações e o apresentador (v4 aprovada).
- `biblioteca-sfx/` — efeitos sonoros de foley real (CC0/CC-BY), com créditos em `CREDITOS.csv`.
