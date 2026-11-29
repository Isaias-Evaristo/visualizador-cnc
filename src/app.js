const movimentos = [
  null,
  { inicio: "(0, 0)", fim: "(40, 0)", trecho: "M20 140H260" },
  { inicio: "(40, 0)", fim: "(40, 20)", trecho: "M260 140V20" },
  { inicio: "(40, 20)", fim: "(0, 20)", trecho: "M260 20H20" },
  { inicio: "(0, 20)", fim: "(0, 0)", trecho: "M20 20V140" }
];

const linhas = document.querySelectorAll(".codigo li");
const destaque = document.querySelector("figure svg path");
const titulo = document.querySelector(".detalhes h3");
const descricao = document.querySelector(".detalhes p");
const tituloTrajetoria = document.querySelector("figure svg title");

linhas.forEach((linha, indice) => {
  const codigo = linha.querySelector("code");
  const comando = codigo.textContent;
  const botao = document.createElement("button");

  botao.type = "button";
  botao.className = "comando";
  botao.setAttribute("aria-pressed", linha.classList.contains("selecionada"));
  botao.append(codigo);
  linha.append(botao);

  botao.addEventListener("click", () => {
    linhas.forEach((item) => {
      const selecionada = item === linha;
      item.classList.toggle("selecionada", selecionada);
      item.querySelector("button").setAttribute("aria-pressed", selecionada);
    });

    const movimento = movimentos[indice];
    titulo.textContent = `Linha ${indice + 1} · ${comando}`;
    destaque.setAttribute("d", movimento?.trecho ?? "");

    tituloTrajetoria.textContent = movimento
      ? `Retângulo com o movimento da linha ${indice + 1} destacado`
      : "Retângulo sem movimento destacado";

    descricao.textContent = movimento
      ? `Movimento linear de ${movimento.inicio} até ${movimento.fim}.`
      : "A ferramenta já está no ponto (0, 0).";
  });
});