# Brabo · Edição dinâmica de vídeo vertical (Claude e Codex)

Skill que ensina a IA a editar Reels, TikTok e Shorts em **Remotion**:
- tela cheia e tela dividida
- hook grande no primeiro frame
- legenda palavra a palavra
- imagens reais e efeitos sonoros de foley real, tudo no tempo da fala

Funciona com **o vídeo que você gravou** ou com **clone de IA** (voz no ElevenLabs e avatar no HeyGen).

## Instalar

### Pelo link (Claude Code ou Codex)
Cole na conversa:

> Instale esta skill: https://github.com/euleomendes/brabo-edicao-clone-ia

### Pelo zip
- **Claude Code ou Codex:** arraste o `.zip` para a conversa e escreva "instale esta skill".
- **claude.ai (site):** vá em Configurações → Capacidades → Skills e envie o `.zip`. Para gerar o zip, use **Code → Download ZIP** nesta página.
- **ChatGPT:** não instala skill. Cole o `INSTRUCOES-CHATGPT.md` nas instruções de um Projeto (detalhes no `LEIA-ME.md`).

### Para a IA que está instalando
1. Baixe o repositório: `git clone https://github.com/euleomendes/brabo-edicao-clone-ia`. Se receber um zip, descompacte numa pasta nova.
2. Copie a pasta inteira, mantendo o nome `brabo-edicao-clone-ia` e com o `SKILL.md` na raiz dela, para:
   - **Claude Code:** `~/.claude/skills/brabo-edicao-clone-ia/` (todos os projetos) ou `.claude/skills/brabo-edicao-clone-ia/` (só o projeto atual)
   - **Codex:** `~/.codex/skills/brabo-edicao-clone-ia/` (todos os projetos) ou `.agents/skills/brabo-edicao-clone-ia/` (só o projeto atual)
3. Se a versão do Codex não listar skills, copie também `codex/AGENTS.md` para a raiz do projeto do usuário e ajuste nele o caminho da skill.
4. Confira se o arquivo `SKILL.md` existe no destino e diga ao usuário para reiniciar a sessão.
5. Não rode nenhum script na instalação. Para renderizar, a pessoa precisa de Node.js 18+ e do ffmpeg (veja o `LEIA-ME.md`).

## Usar
> Use a skill brabo-edicao-clone-ia e edite este vídeo: `<arquivo.mp4>`

ou

> Use a skill brabo-edicao-clone-ia. Narre este roteiro com a minha voz `<VOICE_ID>` e o meu clone `<AVATAR_ID>`.

## O que vem aqui
- `SKILL.md`: o método (pipeline, regras de motion, revisão).
- `references/`: as regras aprovadas em vídeos reais (`feedbacks.md`), a decupagem e as conexões com ElevenLabs e HeyGen.
- `referencias/04` a `07`: projetos completos em Remotion para usar como ponto de partida.
- `biblioteca-sfx/`: 67 efeitos sonoros de foley real (CC0 e CC-BY), com créditos.
- `codex/AGENTS.md` e `INSTRUCOES-CHATGPT.md`: para Codex e ChatGPT.

Os vídeos finais dos projetos de referência e os prints do Google do projeto 06 **não** estão no repositório. Veja `CREDITOS-E-LICENCAS.md` para saber como recriar.

Guia completo em [`LEIA-ME.md`](LEIA-ME.md).
