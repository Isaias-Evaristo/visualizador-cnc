# Visualizador CNC

Desenvolvi o Visualizador CNC para estudar como cada instrução em código G se traduz em um movimento da ferramenta. A aplicação desenha a trajetória em 2D e, ao selecionar uma linha do programa, mostra o trecho correspondente e suas coordenadas de início e fim.

![Demonstração do Visualizador CNC](assets/demo-final.gif)

### Do código à trajetória

A linha de código e o segmento correspondente aparecem em azul.

As cores indicam a profundidade:

- vermelho: Z negativo;
- verde: Z positivo;
- cinza: Z igual a zero.

## Tecnologias e ferramentas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![SVG](https://img.shields.io/badge/SVG-FFB13B?logo=svg&logoColor=black) ![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white) ![GitHub CLI](https://img.shields.io/badge/GitHub_CLI-24292F) ![PowerShell](https://img.shields.io/badge/PowerShell-245A91) ![ScreenToGif](https://img.shields.io/badge/ScreenToGif-47848F)

## Como experimentar

1. Baixe ou clone o projeto e abra `src/index.html` no navegador.

2. No exemplo, altere os valores `Y20` para `Y30` e clique em **Visualizar**.

3. Você também pode alterar os valores `X`, `Y` e `Z` para modificar a trajetória.

4. Selecione uma linha para destacar o movimento correspondente e visualizar suas coordenadas de início e fim.

O visualizador aceita movimentos `G0` e `G1` no plano XY, com coordenadas absolutas X, Y e Z em milímetros.

## Documentação

- [Caso de uso — Identificar uma linha do código G](docs/casos-de-uso/01-identificar-linha.md)
- [Esboço da interface](docs/interface/rascunho.md)
- [Diário do projeto](docs/diario.md)

## Contato

[![LinkedIn de Isaías Evaristo](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat)](https://www.linkedin.com/in/isaias-evaristo-69504b430)

[![Enviar e-mail](https://img.shields.io/badge/E--mail-C62828?style=flat&logo=maildotru&logoColor=white)](mailto:isaias-evaristo156@hotmail.com)