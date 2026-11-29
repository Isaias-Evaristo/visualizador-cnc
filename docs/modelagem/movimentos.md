# Modelo de dados dos movimentos

O visualizador lê as linhas do programa em ordem. Para cada movimento, registra o número da linha, o código, o tipo de movimento e os pontos de início e fim. Cada ponto tem duas coordenadas, X e Y, em milímetros.

## Exemplo observado no painel

| Linha | Código | Tipo | Início (X, Y) | Fim (X, Y) |
|---|---|---|---|---|
| 4 | `G1 X0 Y20` | Linear | (40, 30) | (0, 20) |
| 5 | `G1 X0 Y0` | Linear | (0, 20) | (0, 0) |

O ponto final da linha 4, (0, 20), é o ponto inicial da linha 5. Na linha 5, X permanece em zero e Y diminui de 20 para zero. A ferramenta percorre 20 mm e retorna à origem.

## Regra de continuidade

O ponto final de cada movimento passa a ser a posição atual da ferramenta. Uma linha de comentário preserva essa posição.

Referência de estudo — *Análise e Projeto de Sistemas*, capítulo 7.
