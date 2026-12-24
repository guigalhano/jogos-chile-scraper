"""Importa a transcrição revisada dos PDFs. Execute na raiz do projeto."""
import csv
from tabelas_2027 import AFA, SP
import hashlib
import json
import re
import unicodedata
from datetime import date, datetime
from pathlib import Path

# Tabelas detalhadas das federações (dia e hora por jogo): corrigem o que já foi importado.
DETALHADAS = ('Paulista A2 2027', 'Paulista A3 2027', 'Carioca 2027')
# Jogos fora do estado do campeonato: o mapa confere o estádio pelo estado da sede.
UF_SEDE = {'Belém': 'PA', 'Manaus': 'AM', 'Cariacica': 'ES'}
NOTA = 'Tabela detalhada da federação; horário de Brasília'
A_DEFINIR = 'estádio a definir, mapa usa o habitual do mandante'
NOTAS = {('1', 'Fluminense', 'Volta Redonda'): A_DEFINIR,
         ('2', 'Nova Iguaçu', 'Fluminense'): A_DEFINIR,
         ('3', 'Sampaio Corrêa-RJ', 'Fluminense'): A_DEFINIR,
         ('3', 'Vasco da Gama', 'Botafogo'): A_DEFINIR,
         ('4', 'Nova Iguaçu', 'Botafogo'): A_DEFINIR,
         ('4', 'Flamengo', 'Madureira'): 'jogo a confirmar'}


def normalize(text):
    return ''.join(c for c in unicodedata.normalize('NFD', text.lower()) if c.isalnum())


def key(row):
    return (row['data'], normalize(row['mandante']), normalize(row['visitante']))


def tirar_repetidos_cbf(rows):
    """Remove a linha transcrita de PDF quando a CBF já publica o mesmo jogo.

    A linha da CBF fica e herda o estádio do PDF se vier sem ele."""
    cbf = {key(r): r for r in rows if r.get('fonte') == 'CBF'}
    ficam = []
    for r in rows:
        oficial = cbf.get(key(r)) if r.get('fonte', '').startswith('PDF 2027') else None
        if oficial is None:
            ficam.append(r)
        elif not oficial.get('estadio'):
            oficial['estadio'] = r.get('estadio', '')
            oficial['cidade'] = oficial.get('cidade') or r.get('cidade', '')
    return ficam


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
                if game['campeonato'] == SP:
                    row['fonte'] = 'FPF via ge'
                    row['extra'] += '; Horário de Brasília' if row['hora'] else '; Horário a definir'
                else:
                    row['extra'] += '; Data-base da FPF; cidade de referência do mandante'
            if game['campeonato'] in DETALHADAS:
                row['extra'] = f"pais=Brasil; uf={UF_SEDE.get(row['cidade'], game['uf'])}; {NOTA}"
                if game['campeonato'] == 'Carioca 2027':
                    nota = NOTAS.get((game['rodada'], game['mandante'], game['visitante']))
                    if game['rodada'] == '6':
                        nota = 'data e horário a confirmar'
                    row['extra'] += '; ' + (nota or 'estádio sujeito a laudo')
            raw = '|'.join(row[k] for k in ('fonte', 'competicao', 'data', 'hora',
                                              'mandante', 'visitante'))
            row['id'] = hashlib.sha1(raw.encode()).hexdigest()[:16]
            row['atualizado_em'] = datetime.now().isoformat(timespec='seconds')
            yield row


    with open('argentina_2027.csv', encoding='utf8') as source:
        for g in csv.DictReader(source):
            if date.fromisoformat(g['data']) < date.today():
                continue
            yield dict(id=f"afa-2027-{g['torneio']}-{g['rodada']}-{normalize(g['mandante'])}",
                       fonte='AFA', pais='Argentina', data=g['data'], hora='',
                       competicao='Argentina - Liga Profesional - ' + g['torneio'] + ' 2027',
                       rodada='Fecha ' + g['rodada'], mandante=g['mandante'],
                       visitante=g['visitante'], estadio='', cidade='', url=AFA,
                       extra='pais=Argentina; Data-base da AFA; dia e horário a confirmar',
                       atualizado_em=datetime.now().isoformat(timespec='seconds'))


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
        # Data e horário não fazem parte da identidade do confronto.
        def confronto(g):
            return tuple(g.get(k) for k in ('competicao','rodada','mandante','visitante'))
        oficiais = {confronto(g):g for g in games if g['fonte'] in ('FPF via ge','AFA')}
        detalhados = {confronto(g):g for g in games if NOTA in g['extra']}
        corrigidos = 0
        for r in rows:
            jogo = detalhados.get(confronto(r))
            if jogo and r.get('fonte') == jogo['fonte'] and any(
                    r.get(k) != jogo[k] for k in ('data','hora','cidade','estadio','url','extra')):
                r.update(jogo)
                corrigidos += 1
            tabela = oficiais.get(confronto(r))
            if tabela and r.get('fonte') in ('PDF 2027 SP', tabela['fonte']):
                if not r.get('hora') or tabela['hora']:
                    if r.get('id') != tabela['id'] or r['data'] != tabela['data']:
                        r.update(tabela)
                        corrigidos += 1
            novo = retificacoes.get(key(r))
            if novo and r.get('fonte') == novo['fonte'] and r['competicao'] == novo['competicao'] and r['hora'] != novo['hora']:
                r.update(novo)
                corrigidos += 1
        antes = len(rows)
        rows = tirar_repetidos_cbf(rows)
        repetidos = antes - len(rows)
        seen = {key(r) for r in rows}
        ids = {r.get('id') for r in rows}
        added = []
        for game in games:
            if key(game) not in seen and game['id'] not in ids:
                added.append(game)
                seen.add(key(game))
        print(path, 'novos', len(added), 'corrigidos', corrigidos, 'repetidos da CBF', repetidos)
        if not added and not corrigidos and not repetidos:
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
