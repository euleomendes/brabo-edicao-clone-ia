# Regras que vieram de feedback (vídeos aprovados)

- **Sem textinhos técnicos** (coordenadas, "FIG. 01", rótulos de planta). Poluem e não ensinam.
- **Sem linha divisória** entre motion e clone. Use uma transparência (degradê) no topo do vídeo do apresentador, nunca um corte seco.
- **Entrada 30 frames, saída 15.** Entrar devagar dá leitura; sair rápido dá ritmo.
- **Lettering da direita para a esquerda**, com deslocamento longo e blur.
- **Stagger curto (1–2 frames)** entre palavras. Stagger longo parece lento.
- **Título curto.** Se precisa de mais de 3 palavras, a ideia deveria ser uma imagem.
- **A legenda é a fala inteira**, palavra a palavra. Títulos não repetem a legenda.
- **Sem trilha por padrão** em conteúdo falado; só se o usuário pedir.
- **Clone sempre no mesmo lugar** (metade de baixo, 9:8) para o olho não procurar.
- **Abrir e fechar com a mesma referência** dá sensação de história completa.
- **Nunca sobrescrever uma versão entregue**: v1, v2, v3.

## Vídeo gravado pelo próprio usuário (aprovado: Google AI Plus, v4 · dez/2026)
- **Sem ElevenLabs/HeyGen quando o usuário manda o vídeo gravado.** Extraia o áudio (`public/narracao.mp3`), transcreva com Whisper (`--word_timestamps True`), use `OFF = 0` e extraia os frames do próprio vídeo como "clone" (`crop` 9:8 no rosto e ombros).
- **Abrir em tela dividida, com hook no frame 0.** A primeira batida é S: o usuário embaixo e, em cima, uma imagem chamativa que já está na tela no primeiro frame (entrada começando em t negativo). Nunca abrir com tela vazia ou só motion.
- **Quanto mais imagens reais, melhor.** Prefira, nesta ordem:
  1. prints das páginas oficiais (Chrome headless do Remotion, `--force-device-scale-factor=2` ou `3`);
  2. artes e vídeos oficiais do site;
  3. fotos reais CC0 (Openverse).

  Use ícone desenhado só quando não houver imagem real.
- **Frase oficial em vez de texto inventado.** Para prazo, preço e regra, recorte a frase da página oficial com zoom e destaque a palavra-chave em sincronia com a fala. Se o recorte ficar pequeno demais para ler no celular, encurte a frase.
- **Efeitos sonoros de foley real, nada de som digital antigo.** Papel, caneta, interruptor, moeda, relógio e whoosh de ar, vindos da `biblioteca-sfx/` (Openverse, só CC0/CC-BY).
  - Cada efeito nasce junto com o elemento visual, com volume entre 0.25 e 0.55, e a voz manda.
  - Registre no projeto os créditos dos sons CC-BY, para irem na descrição do post.

## Hook grande e transição suave (aprovado: Remover dados com IA, v4 · dez/2026)
- **Hook escrito grande no topo, já no frame 0.** Uma frase provocativa de 2 a 3 linhas resume a promessa do vídeo, por exemplo "SEUS DADOS ESTÃO / **EXPOSTOS** NA **INTERNET** / E VOCÊ NÃO SABIA!".
  - Use as palavras-chave no acento, `t0` negativo para já estar na tela e um leve pulso.
  - Ela fica a batida inteira, com a imagem real logo abaixo.
  - Pode passar a regra de 3 palavras do título: é o hook, não um título de batida.
- **Espaço entre as linhas do hook.** Em Anton maiúsculo, os acentos (Ã, Ê, Õ) encostam na linha de cima. Deixe as linhas cerca de 1,1× o tamanho da fonte entre si: com `size` 128, os centros ficam a cerca de 160 px.
- **Emoji real temático quando reforça a ideia.** Use Apple Color Emoji, grande e com sombra, por exemplo 🔓 no hook ("expostos") e 🔒 no fechamento ("removido"), com um som de clique ao fechar. O emoji complementa a imagem real e não a substitui.
- **Transparência entre as informações e o apresentador.**
  - Extraia os frames com cerca de 140 px a mais acima, por exemplo `crop=1080:1100:0:<y−140>`.
  - Posicione o vídeo em `top: HALF − 140`.
  - Aplique `mask-image: linear-gradient(180deg, transparente 0, 25% em ~77px, opaco em ~200px)`.
  - O rosto fica no mesmo lugar, e só o fundo do cenário se dissolve no fundo do motion.
- **Nenhum corte com tela vazia.** O primeiro elemento de cada batida entra no próprio corte (`BEATS[i].t0`), não na primeira palavra-chave. Confira 5 frames depois de cada corte.
