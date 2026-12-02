# Biblioteca de efeitos sonoros (foley real)

Sons gravados de verdade — papel, caneta, interruptor, moeda, relógio, ar (whoosh), vidro, sino de mesa.
Nada de 8-bit, beep, synth ou "som de videogame": o script filtra isso pelos títulos e tags.

- **Fonte:** [Openverse](https://openverse.org) (a maioria vem do Freesound).
- **Licenças:** só **CC0** (livre, sem crédito) e **CC-BY** (livre, **com crédito ao autor**). Nada "NC" (não comercial).
- **Créditos:** `CREDITOS.csv` — título, autor, licença e link de cada arquivo.

## Pastas
whoosh · papel · pagina · pop · clique · caneta · relogio · moeda · teclado · sino · impacto · carimbo · notificacao

## Baixar mais
Edite `CATEGORIAS` em `_baixar_openverse.py` (categoria → termos de busca em inglês) e rode:
```
python3 -I _baixar_openverse.py
```
Ele só baixa o que falta (até 6 por categoria) e atualiza o `CREDITOS.csv`.

## Usar num vídeo Remotion
Normalize e copie para `public/sfx/` do projeto e liste os disparos em `src/sfx.tsx`
(veja `google-ai-plus/src/sfx.tsx`: cada efeito nasce no mesmo `w(palavra)` do elemento visual, volume 0.25–0.55).
