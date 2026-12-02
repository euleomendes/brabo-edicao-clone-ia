# Conectar ElevenLabs e HeyGen (Claude e Codex)

Só é preciso no fluxo com clone de IA. Para editar o vídeo que você mesmo gravou, pule este arquivo.

## ElevenLabs (voz)
1. Clone sua voz no ElevenLabs: **Voices → Add voice → Instant/Professional Voice Clone**. Copie o **Voice ID** em My Voices.
2. No Claude: **Configurações → Conectores**, procure **ElevenLabs** e conecte com a sua conta.
3. Sem conector na lista: use o MCP oficial — https://github.com/elevenlabs/elevenlabs-mcp — com a sua chave de https://elevenlabs.io/app/settings/api-keys.
4. Teste: `Gere "teste de voz" com a minha voz <VOICE_ID>`.

A chave de API é como uma senha: não mostre na tela, não cole em grupo, não salve dentro do projeto.

## HeyGen (clone)
1. Crie seu **Digital Twin** no HeyGen a partir de um vídeo seu falando para a câmera (boa luz, fundo limpo, 2–5 min, olhando para a lente).
2. No Claude: **Configurações → Conectores → HeyGen** e autorize sua conta. Se precisar adicionar manualmente, use **Adicionar conector personalizado** com a URL do MCP indicada na documentação do HeyGen (https://docs.heygen.com).
3. Teste: `Liste os meus avatares do HeyGen` e copie o **Avatar ID**.

## No Codex
O Codex usa MCP configurado em `~/.codex/config.toml`. O jeito mais simples é pelo terminal:
```
# ElevenLabs (MCP oficial; precisa do uv: https://docs.astral.sh/uv/)
codex mcp add elevenlabs --env ELEVENLABS_API_KEY=<SUA_CHAVE> -- uvx elevenlabs-mcp

# HeyGen (servidor remoto; pegue a URL do MCP em https://docs.heygen.com)
codex mcp add heygen --url <URL_DO_MCP_DO_HEYGEN>

codex mcp list   # confere se os dois aparecem
```
- A chave fica no `config.toml` da sua pasta pessoal, fora do projeto. Nunca coloque a chave no `AGENTS.md` nem no código.
- Se o servidor do HeyGen pedir login (OAuth), rode `codex mcp login heygen`.
- Teste dentro do Codex: `Liste os meus avatares do HeyGen` e `Gere "teste de voz" com a minha voz <VOICE_ID>`.
- Para o Codex baixar o Remotion e o Chrome do render na primeira vez, ele precisa de acesso à rede. Aprove quando ele pedir, ou rode `npm i` você mesmo.

## Salvar os IDs
```
VOZ    ElevenLabs voice_id → <SEU_VOICE_ID>
CLONE  HeyGen avatar_id    → <SEU_AVATAR_ID>
FORMATO 1080×1920 · 30 fps · clone na metade de baixo
```
Cole isso na conversa ou peça para a IA salvar: no Claude, na memória do projeto; no Codex, no `AGENTS.md` do projeto (só IDs, nunca chaves).

## Sem conector (ChatGPT, Codex sem MCP ou manual)
- Gere a narração no site do ElevenLabs e baixe o MP3.
- No HeyGen, crie um vídeo com seu avatar usando **Upload audio** com esse MP3.
- Coloque os dois arquivos em `public/` (`narracao.mp3` e `clone.mp4`) e siga do passo 2 da skill.
