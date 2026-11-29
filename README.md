\# Visualizador CNC



Edite um programa em código G e visualize a trajetória em 2D. Clique em uma linha para destacar o movimento e conferir as coordenadas de partida e chegada.



!\[Demonstração do Visualizador CNC: edição da linha 4 e atualização da trajetória](assets/demo.gif)



\## Como experimentar



1\. Baixe ou clone o projeto e abra `src/index.html` no navegador.

2\. No exemplo, altere os dois valores `Y20` para `Y30` e clique em \*\*Visualizar\*\*.

3\. Selecione a linha 3. O lado direito do retângulo fica destacado, e o painel mostra o movimento de (40, 0) até (40, 30).



O visualizador aceita movimentos G0 e G1 no plano XY, com coordenadas absolutas em milímetros.



\## Documentação



\- \[Caso de uso — Identificar uma linha do código G](docs/casos-de-uso/01-identificar-linha.md)

\- \[Esboço da interface](docs/interface/rascunho.md)

\- \[Diário do projeto](docs/diario.md)

