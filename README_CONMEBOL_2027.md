# Libertadores e Sudamericana 2027 (fases iniciais)

`conmebol_2027.csv` traz os jogos das artes oficiais da CONMEBOL de 18/12/2026: Libertadores Fase 1 (2 a 11/2) e Fase 2 (16 a 25/2), Sudamericana Primeira Fase (23/2 a 4/3). São 54 jogos de ida e volta. Na volta o mandante é o segundo clube da arte.

- `hora` já está em UTC-3, referência do scraper oficial (`scrap_conmebol.py`). O horário local da arte fica em `hora_local` e vai para o campo `extra`.
- Cidade vazia = a arte diz "a confirmar". O jogo entra sem coordenada própria e o mapa estima pelo estádio do mandante.
- Sport Huancayo x Atlético Nacional: a arte traz "19:00 PER / 21:00 COL", mas Peru e Colômbia têm o mesmo fuso. Foi lido como 19:00 local nas duas partidas (21:00 UTC-3). Confira quando a CONMEBOL confirmar.
- `Ganador E1/E2/E3` são os vencedores da Fase 1, ainda sem definição.

`python importar_conmebol_2027.py` (raiz do projeto) apaga e recria as linhas `codigo_manual=cmb2027-...` em `data/jogos_programados.*`, só de hoje em diante, e descarta as que o scraper oficial já trouxe (mesma competição, mesmos clubes, data a até 3 dias). O fluxo `atualizar-conmebol.yml` roda o importador depois do merge. Para novas fases, acrescente linhas ao CSV com lat/lng da cidade (centro do município).
