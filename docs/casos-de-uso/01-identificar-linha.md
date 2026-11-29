\# Caso de uso 01 — Identificar uma linha do código G



\## Informações básicas



O usuário quer entender o que uma linha do código G faz. O caso começa

quando ele seleciona uma linha após gerar a trajetória.



\## Entradas e saídas



\- \*\*Entrada:\*\* linha selecionada pelo usuário.

\- \*\*Saída:\*\* painel com o número da linha, o comando e uma explicação curta.

&#x20; Quando houver movimento, o painel mostra os pontos inicial e final,

&#x20; e o visualizador destaca o segmento correspondente.



\## Detalhes



1\. O visualizador recebe a seleção e identifica o conteúdo da linha.

2\. Se a linha gerar um movimento, exibe seus dados e destaca o segmento.

3\. Se a linha for um comentário, remove o destaque anterior e mostra

&#x20;  “Esta linha não gera movimento”.



\## Critério de aceitação



Com o retângulo de 40 × 20 mm na tela, selecionar a linha que fecha o

contorno deve destacar o segmento de (0, 20) a (0, 0). Ao selecionar um

comentário em seguida, o destaque deve desaparecer.



\## Referência



Alan Dennis e Barbara Haley Wixom, \*Análise e Projeto de Sistemas\*,

2ª edição, capítulo 5, p. 123.

