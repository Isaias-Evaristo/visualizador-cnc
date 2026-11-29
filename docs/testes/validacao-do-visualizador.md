# Validação do Visualizador CNC

Testes manuais realizados em 29/11/2026 no navegador.

## Programa usado nos testes

```text
G0 X0 Y0
G1 X40 Y0
G1 X40 Y30
G1 X0 Y20
G1 X0 Y0
; fim do contorno
```

| Teste | Como reproduzir | Resultado observado |
|---|---|---|
| Seleção de comentário | Clicar em Visualizar, selecionar a linha 4 e depois a linha 6. | O destaque azul desapareceu, o contorno ficou visível e o painel exibiu “Esta linha é um comentário e não gera movimento.” |
| Comando fora do escopo | Selecionar a linha 3, trocar `G1 X40 Y30` por `G2 X40 Y30` no editor e clicar em Visualizar. | O aviso exibiu “Linha 3: use G0 ou G1.” A lista e o desenho preservaram a última trajetória válida. |

Os dois testes passaram.

[Caso de uso relacionado — Identificar uma linha do código G](../casos-de-uso/01-identificar-linha.md)
