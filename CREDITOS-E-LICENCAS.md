# Créditos e licenças

## Efeitos sonoros (`biblioteca-sfx/` e `referencias/*/public/sfx/`)
- Todos vêm do [Openverse](https://openverse.org).
- São 43 sons **CC0** (domínio público) e 24 sons **CC-BY** (é preciso creditar o autor).
- Autor, licença e link de cada som estão em `biblioteca-sfx/CREDITOS.csv`.
- Ao publicar um vídeo com um som CC-BY, coloque o crédito na descrição do post. Cada projeto tem um `CREDITOS-SFX.txt` pronto.
- Nenhum som tem licença NC (não comercial) nem SA.

## Imagens

| Onde | Origem | Licença |
|---|---|---|
| `referencias/06…/public/ref/foto-*.jpg` | fotos do Flickr encontradas pelo Openverse | CC0 |
| `referencias/07…/public/ref/lgpd-*.png` | Lei nº 13.709/2018, [planalto.gov.br](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) | texto de lei, sem direito autoral (Lei 9.610/98, art. 8º, IV) |
| `referencias/07…/public/ref/ryd-*`, `dash-*`, `info-*` | [k7cfo/remove-your-data](https://github.com/k7cfo/remove-your-data), com dados de exemplo da ferramenta | Apache-2.0, © dos autores do projeto |

## O que não está no repositório

### Prints e vídeos do Google (projeto 06)
São materiais e marcas do Google, então não são redistribuídos aqui. Para recriar o projeto, tire os prints das páginas oficiais (Chrome headless, `--force-device-scale-factor=2`) e salve em `public/ref/` com os nomes usados em `src/Scenes.tsx`:
- https://gemini.google/br/students/?hl=pt-BR
- https://one.google.com/about/google-ai-plans/?hl=pt-BR
- https://notebook.google/, incluindo o vídeo `overview-page-hero.mp4` (veja o `LEIA-ME.md`)

### Vídeos finais dos projetos de referência
Ficam fora para deixar o repositório leve e porque mostram a pessoa que gravou. Eles vão apenas no pacote `.zip` distribuído à parte.

## Marcas
Google, Gemini, NotebookLM, The Economist, HeyGen, ElevenLabs, Claude, Codex e ChatGPT pertencem aos seus donos e aparecem só como referência.
