# Competições no Brasil em 2027

Levantamento parcial de 15/12/2026. O arquivo brasil_2027.csv contém os confrontos da primeira fase com dois clubes identificados. A coluna url aponta para a tabela consultada. O PDF do Amazonas é uma cópia publicada pelo Portal Esporte Manaus. Os demais são das federações. Horários conforme os documentos, sem conversão de fuso.

| UF | Confrontos | Dia definido |
|---|---:|---:|
| AM | 28 | 28 |
| BA | 45 | 5 |
| GO | 48 | 7 |
| MT | 45 | 10 |
| RN | 28 | 8 |
| SP (Copinha) | 192 | 192 |
| Total | 386 | 250 |

Execute `python importar_brasil_2027.py` na raiz com Python 3.11 ou posterior. O fluxo atualizar-brasil.yml também executa a importação. O script lê a transcrição local e acrescenta jogos de hoje em diante com inicio igual a fim. Preserva registros existentes. Datas únicas em tabelas básicas ainda podem mudar.

A revisão das fontes é manual. Quando sair uma nova versão, atualize as linhas e URLs no CSV antes de importar. Para jogos já publicados que mudaram de dia ou horário, confira e corrija também a agenda existente. A deduplicação compara ID ou dia e nomes normalizados dos dois clubes. Abreviações diferentes podem exigir revisão.

Paulistão A2 e A3 (120 jogos cada) e a Taça Guanabara do Carioca (36) têm dia e hora das tabelas detalhadas da FPF e da FERJ recebidas em 23/12/2026. O importador corrige por confronto e rodada os jogos já publicados dessas três competições.
