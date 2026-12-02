#!/usr/bin/env python3
"""Monta/atualiza a biblioteca de efeitos sonoros a partir do Openverse (sons reais, CC0/CC-BY).

Uso:  python3 -I _baixar_openverse.py            (baixa o que faltar)
Cada categoria vira uma pasta; CREDITOS.csv guarda título, autor, licença e link de cada arquivo.
CC-BY exige crédito ao autor quando publicar (copie a linha do CREDITOS.csv na descrição).
"""
import csv, json, os, re, sys, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
UA = {'User-Agent': 'sfx-library-script/1.0'}
POR_CATEGORIA = 6
MAX_MS = 7000  # efeitos curtos

# categoria -> buscas (foley real, nada de 8-bit)
CATEGORIAS = {
    'whoosh': ['whoosh swish air', 'swoosh transition', 'swish fast'],
    'papel': ['paper slide', 'paper rustle short', 'paper sheet'],
    'pagina': ['page turn', 'book page flip'],
    'pop': ['mouth pop', 'cork pop', 'pop small'],
    'clique': ['light switch click', 'mouse click', 'button click mechanical'],
    'caneta': ['marker writing', 'pen scribble', 'pencil writing'],
    'relogio': ['clock ticking', 'clock tick tock'],
    'moeda': ['coins drop', 'cash register', 'coin'],
    'teclado': ['keyboard typing', 'typing computer keyboard'],
    'sino': ['desk bell', 'bell ding', 'service bell'],
    'impacto': ['soft thud', 'book drop table', 'wood knock'],
    'carimbo': ['stamp', 'rubber stamp'],
    'notificacao': ['phone notification real', 'glass tap'],
}
RUIM = re.compile(r'8[\s-]?bit|chip ?tune|retro|arcade|\bgame\b|synth|beep|blip|bleep|laser|electronic|digital|glitch|video ?game|nes\b|sci-?fi|cartoon|music|loop|song', re.I)


def get(url):
    # curl usa os certificados do sistema (o Python.org do Mac às vezes vem sem)
    import subprocess
    return subprocess.run(['curl', '-sfL', '--max-time', '40', '-A', UA['User-Agent'], url], check=True, capture_output=True).stdout


def slug(s):
    s = re.sub(r'[^a-zA-Z0-9]+', '-', s).strip('-').lower()
    return s[:40] or 'som'


def main():
    cred_path = os.path.join(HERE, 'CREDITOS.csv')
    rows, seen = [], set()
    if os.path.exists(cred_path):
        with open(cred_path, newline='', encoding='utf-8') as f:
            rows = list(csv.DictReader(f))
        seen = {r['id'] for r in rows}
    for cat, queries in CATEGORIAS.items():
        os.makedirs(os.path.join(HERE, cat), exist_ok=True)
        have = sum(1 for r in rows if r['categoria'] == cat)
        for q in queries:
            if have >= POR_CATEGORIA:
                break
            qs = urllib.parse.urlencode({'q': q, 'license': 'cc0,by', 'page_size': 20})
            try:
                data = json.loads(get(f'https://api.openverse.org/v1/audio/?{qs}'))
            except Exception as e:
                print('  falha na busca', q, e)
                continue
            time.sleep(0.8)
            for r in data.get('results', []):
                if have >= POR_CATEGORIA:
                    break
                dur = r.get('duration') or 0
                if r['id'] in seen or not r.get('url') or dur <= 0 or dur > MAX_MS:
                    continue
                txt = ' '.join([r.get('title') or '', ' '.join(t.get('name', '') for t in r.get('tags') or [])])
                if RUIM.search(txt):
                    continue
                ext = (r.get('filetype') or 'mp3').lower()
                name = f"{cat}-{have + 1:02d}-{slug(r.get('title') or '')}.{ext}"
                try:
                    blob = get(r['url'])
                except Exception as e:
                    print('  falha no download', r['url'], e)
                    continue
                with open(os.path.join(HERE, cat, name), 'wb') as f:
                    f.write(blob)
                rows.append({'categoria': cat, 'arquivo': f'{cat}/{name}', 'titulo': r.get('title') or '', 'autor': r.get('creator') or '',
                             'licenca': f"CC {r['license'].upper()} {r.get('license_version') or ''}".strip(), 'fonte': r.get('source') or '',
                             'link': r.get('foreign_landing_url') or '', 'duracao_ms': dur, 'id': r['id']})
                seen.add(r['id'])
                have += 1
                print(f'  + {cat}/{name}  ({r["license"]}, {dur} ms)')
                time.sleep(0.3)
        print(f'{cat}: {have} sons')
    with open(cred_path, 'w', newline='', encoding='utf-8') as f:
        wtr = csv.DictWriter(f, fieldnames=['categoria', 'arquivo', 'titulo', 'autor', 'licenca', 'fonte', 'link', 'duracao_ms', 'id'])
        wtr.writeheader()
        wtr.writerows(rows)
    print('ok', len(rows), 'sons')


if __name__ == '__main__':
    sys.exit(main())
