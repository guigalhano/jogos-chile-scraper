"""Importa a transcrição revisada dos PDFs. Execute na raiz do projeto."""
import csv
import hashlib
import json
import re
import unicodedata
from datetime import date, datetime
from pathlib import Path


def normalize(text):
    return ''.join(c for c in unicodedata.normalize('NFD', text.lower()) if c.isalnum())


def key(row):
    return (row['data'], normalize(row['mandante']), normalize(row['visitante']))


def rodada(texto):
    # "1" e "1 - Grupo 01" viram "Rodada ..."; fases de copa ("1ª Fase") ficam como estão.
    return 'Rodada ' + texto if re.match(r'\d+(\s|$)', texto) else texto


def fixtures():
    with open('brasil_2027.csv', encoding='utf8') as source:
        for game in csv.DictReader(source):
            start, end = game['inicio'], game['fim']
            if not ('2027-01-01' <= start <= end <= '2027-12-31'):
                raise ValueError(game)
            date.fromisoformat(end)
            if date.fromisoformat(start) < date.today() or start != end:
                continue
            row = dict(fonte='PDF 2027 ' + game['uf'],
                       competicao='Brasil - ' + ('' if game['campeonato'].startswith('Copa ') else 'Campeonato ') + game['campeonato'],
                       data=start, rodada=rodada(game['rodada']),
                       extra='pais=Brasil; uf=' + game['uf'], pais='Brasil')
            for field in ('hora', 'mandante', 'visitante', 'estadio', 'cidade', 'url'):
                row[field] = game[field]
            if game['uf'] == 'SP' and game['campeonato'].startswith('Paulista'):
                row['extra'] += '; Data-base da FPF; cidade de referência do mandante'
            raw = '|'.join(row[k] for k in ('fonte', 'competicao', 'data', 'hora',
                                              'mandante', 'visitante'))
            row['id'] = hashlib.sha1(raw.encode()).hexdigest()[:16]
            row['atualizado_em'] = datetime.now().isoformat(timespec='seconds')
            yield row


def main():
    games = sorted(fixtures(), key=key)
    for ext in ('json', 'csv'):
        path = Path('data/jogos_programados.' + ext)
        with path.open(encoding='utf-8-sig', newline='') as src:
            if ext == 'json':
                rows = json.load(src)
            else:
                reader = csv.DictReader(src)
                fields = reader.fieldnames
                rows = list(reader)
        # A retificação de horário da Copinha muda também o ID calculado.
        retificacoes = {key(g): g for g in games if g['fonte'] == 'PDF 2027 SP'
                        and g['url'].endswith('/Competicoes/Tabela.aspx')}
        corrigidos = 0
        for r in rows:
            novo = retificacoes.get(key(r))
            if novo and r.get('fonte') == novo['fonte'] and r['competicao'] == novo['competicao'] and r['hora'] != novo['hora']:
                r.update(novo)
                corrigidos += 1
        seen = {key(r) for r in rows}
        ids = {r.get('id') for r in rows}
        added = []
        for game in games:
            if key(game) not in seen and game['id'] not in ids:
                added.append(game)
                seen.add(key(game))
        print(path, len(added))
        if not added and not corrigidos:
            continue
        tmp = path.with_suffix('.' + ext + '.tmp')
        with tmp.open('w', encoding='utf-8-sig' if ext == 'csv' else 'utf8', newline='') as out:
            if ext == 'json':
                json.dump(rows + added, out, indent=2, ensure_ascii=False)
                out.write('\n')
            else:
                writer = csv.DictWriter(out, fieldnames=fields, extrasaction='ignore')
                writer.writeheader()
                writer.writerows(rows + added)
        tmp.replace(path)


if __name__ == '__main__':
    main()
