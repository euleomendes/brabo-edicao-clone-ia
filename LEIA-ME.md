# Brabo · Edição dinâmica com clone de IA

Material da Brabo Space para a comunidade Invasores HeyGen. Funciona no **Claude**, no **Codex** e no **ChatGPT**. A skill ensina a IA a transformar um roteiro em vídeo vertical editado, com a sua voz (ElevenLabs), o seu clone (HeyGen) e a edição em código (Remotion). Também funciona com **o seu próprio vídeo gravado**, sem clone.

## O que tem aqui
```
brabo-edicao-clone-ia/
├── README.md                 ← instalar pelo link do GitHub ou pelo zip
├── CREDITOS-E-LICENCAS.md    ← de onde vem cada som e imagem
├── SKILL.md                  ← a skill (o que a IA lê, Claude e Codex)
├── INSTRUCOES-CHATGPT.md     ← versão para colar no ChatGPT
├── codex/AGENTS.md           ← modelo para a raiz do projeto no Codex
├── references/
│   ├── conexoes.md           ← conectar ElevenLabs e HeyGen
│   ├── decupagem.md          ← como pensar as cenas + exemplo
│   └── feedbacks.md          ← regras de vídeos aprovados (inclui vídeo gravado, imagens reais e SFX)
├── biblioteca-sfx/           ← efeitos sonoros de foley real (CC0/CC-BY) + créditos + script para baixar mais
└── referencias/
    ├── 04-triangulo-kanizsa/          ← projeto completo + video-final.mp4
    ├── 05-economist-2027/             ← projeto completo + video-final.mp4
    ├── 06-google-ai-plus-video-gravado/ ← vídeo gravado + imagens reais + SFX (v4 aprovada)
    └── 07-remover-dados-hook-grande/    ← hook grande, emoji e transparência na divisão (v4 aprovada)
```

## Instalar no Claude
- **Claude Code / app desktop:** copie a pasta `brabo-edicao-clone-ia` para `.claude/skills/` dentro da sua pasta de projeto (ou para `~/.claude/skills/`, para valer em todos os projetos). Depois reinicie a sessão.
- **claude.ai:** vá em Configurações → Capacidades → Skills e envie o `.zip`.
- Para usar, peça assim: *"Use a skill brabo-edicao-clone-ia. Narre esse roteiro com a minha voz <VOICE_ID>, coloque meu clone <AVATAR_ID> e faça a edição dinâmica."* Se for o seu próprio vídeo: *"Use a skill brabo-edicao-clone-ia e edite este vídeo: <arquivo>."*

## Instalar no Codex
O Codex lê skills no mesmo formato (`SKILL.md` com `name` e `description`).
- **Só neste projeto:** copie a pasta `brabo-edicao-clone-ia` para `.agents/skills/` dentro da pasta do projeto.
- **Em todos os projetos:** copie a pasta para `~/.codex/skills/`.
- Reinicie o Codex e confira com `/skills`, ou peça "liste suas skills".
- Se a sua versão do Codex não mostrar skills, copie `codex/AGENTS.md` para a **raiz do projeto** e ajuste nele o caminho da pasta da skill. O Codex lê o `AGENTS.md` sozinho e passa a seguir a skill.
- Para usar, peça assim: *"Use a skill brabo-edicao-clone-ia e edite este vídeo: <arquivo>."*
- O Codex roda o Remotion e o ffmpeg no terminal. Na primeira instalação (`npm i`), ele precisa de acesso à rede, então aprove quando ele pedir.
- Para ElevenLabs e HeyGen pelo Codex, veja `references/conexoes.md`, seção **No Codex**.

## Usar no ChatGPT
O ChatGPT não roda o Remotion. Ele escreve o código, e a renderização acontece na sua máquina.

1. No ChatGPT, crie um **Projeto** (barra lateral → *Novo projeto*). Dê um nome, por exemplo "Edição Brabo".
2. Abra as **instruções do projeto** e cole o conteúdo inteiro do `SKILL.md`, sem o bloco `---` do topo. Logo abaixo, cole também o conteúdo do `references/feedbacks.md`.
3. Em **Arquivos do projeto**, anexe:
   - `references/decupagem.md` e `references/conexoes.md`
   - os 5 arquivos de `src/` de **um** projeto de referência (o `06-google-ai-plus-video-gravado` é o mais completo): `core.tsx`, `Scenes.tsx`, `index.tsx`, `lib.tsx`, `words.ts` e também o `sfx.tsx`
   - `biblioteca-sfx/CREDITOS.csv`, para ele saber quais sons existem
4. Numa conversa dentro do projeto, mande o roteiro ou a transcrição com os tempos das palavras e peça a edição. A voz e o clone você gera direto nos sites do ElevenLabs e do HeyGen (veja `references/conexoes.md`). Se for vídeo gravado, transcreva com Whisper.
5. Copie o código que ele devolver para a pasta do projeto na sua máquina e renderize (próxima seção).

## Abrir os projetos de referência
Você precisa de Node.js 18+ e do ffmpeg. Dentro de uma das pastas de `referencias/`, rode:
```
npm init -y
npm i remotion@4.0.482 @remotion/cli@4.0.482 @remotion/google-fonts@4.0.482 react@19.2.3 react-dom@19.2.3
npx remotion studio src/index.tsx
```
Projetos **04 e 05:** a narração original está em `public/`. O vídeo do clone **não** vai no pacote. Coloque o **seu** clone em `public/clone.mp4` e extraia os frames:
```
ffmpeg -i public/clone.mp4 -vf "fps=30,crop=1012:900:424:30,scale=1080:960" -q:v 3 public/clone/%04d.jpg
```
Depois ajuste `CLONE_N` em `src/index.tsx` para o número de frames gerados.

Projeto **06 (vídeo gravado):** o pacote não traz o vídeo original nem o vídeo oficial do NotebookLM (são pesados). Para recriar:
- coloque o seu vídeo em `public/original.mp4`
- extraia o áudio: `ffmpeg -i public/original.mp4 -vn public/narracao.mp3`
- extraia os frames: `ffmpeg -i public/original.mp4 -vf "fps=30,crop=1080:960:0:290" -q:v 3 public/clone/%04d.jpg`
- baixe o vídeo do NotebookLM para `public/ref/nb-hero.mp4`, a partir de `https://notebook.google/_/static/branding/v6/videos/overview-page-hero.mp4`

Projeto **07 (remover dados):** mesmo processo do 06, mas os frames saem mais altos por causa da transparência: `ffmpeg -i public/original.mp4 -vf "fps=30,crop=1080:1100:0:100" -q:v 3 public/clone2/%04d.jpg`.

Para estudar o resultado final de cada projeto, assista ao `video-final.mp4`. Ele vem só no pacote `.zip`, não no GitHub.

## Efeitos sonoros
A `biblioteca-sfx/` traz sons gravados de verdade (papel, caneta, interruptor, moeda, relógio, whoosh de ar), sem nada de 8-bit. Para baixar mais, rode `python3 -I _baixar_openverse.py`. Os sons **CC-BY** exigem crédito na descrição do post, e o `CREDITOS.csv` traz autor e link de cada um.

## Direitos
- Voz, imagem e identidade do Fernando aparecem só como demonstração: use as suas.
- Marcas citadas (The Economist, Google, Gemini, NotebookLM, HeyGen, ElevenLabs) pertencem aos donos.
- Os prints do projeto 06 vêm das páginas oficiais do Google e servem como exemplo de uso editorial.
- As fotos são CC0 (Openverse).
- Não há chaves de API nem IDs pessoais neste pacote.
