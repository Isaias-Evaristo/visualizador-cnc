const programa = document.querySelector("#programa");
const botaoVisualizar = document.querySelector("#visualizar");
const lista = document.querySelector(".codigo");
const svg = document.querySelector("figure svg");
const legenda = document.querySelector("figcaption");
const tituloPainel = document.querySelector(".detalhes h3");
const descricao = document.querySelector(".detalhes p");

const formato = new Intl.NumberFormat("pt-BR", {
  maximumFractionDigits: 4,
});

function mostrarPonto(ponto) {
  return `(${formato.format(ponto.x)}, ${formato.format(
    ponto.y
  )}, ${formato.format(ponto.z)})`;
}

function corDaProfundidade(z) {
  if (z < 0) return "#dc2626";
  if (z > 0) return "#16a34a";
  return "#64748b";
}

function lerPrograma(texto) {
  const linhas = [];
  let posicao = { x: 0, y: 0, z: 0 };

  for (const [indice, original] of texto.split(/\r?\n/).entries()) {
    const codigo = original.trim();
    if (!codigo) continue;

    const numero = indice + 1;
    const instrucao = codigo.split(";")[0].trim().toUpperCase();

    const linha = {
      numero,
      codigo,
      tipo: "comentario",
      inicio: { ...posicao },
      fim: { ...posicao },
    };

    if (instrucao) {
      const comando = /^(G0?[01])(?=\s|[XYZ]|$)/.exec(instrucao);

      if (!comando) {
        throw new Error(`Linha ${numero}: use G0 ou G1.`);
      }

      linha.tipo =
        Number(comando[1].slice(1)) === 0 ? "rapido" : "linear";

      const destino = { ...posicao };
      const eixos = new Set();

      let restante = instrucao.slice(comando[0].length).trim();

      while (restante) {
        const coordenada =
          /^([XYZ])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))/.exec(restante);

        if (!coordenada) {
          throw new Error(
            `Linha ${numero}: confira as coordenadas X, Y e Z.`
          );
        }

        const eixo = coordenada[1].toLowerCase();
        const valor = Number(coordenada[2]);

        if (eixos.has(eixo) || !Number.isFinite(valor)) {
          throw new Error(
            `Linha ${numero}: confira o eixo ${eixo.toUpperCase()}.`
          );
        }

        eixos.add(eixo);
        destino[eixo] = valor;
        restante = restante.slice(coordenada[0].length).trim();
      }

      if (eixos.size === 0) {
        throw new Error(
          `Linha ${numero}: informe pelo menos X, Y ou Z.`
        );
      }

      linha.fim = destino;
      posicao = destino;
    }

    linhas.push(linha);
  }

  if (!linhas.some((linha) => linha.tipo !== "comentario")) {
    throw new Error("Digite pelo menos um movimento G0 ou G1.");
  }

  return linhas;
}

function desenhar(linhas) {
  let minX = 0;
  let maxX = 0;
  let minY = 0;
  let maxY = 0;

  for (const { fim } of linhas) {
    minX = Math.min(minX, fim.x);
    maxX = Math.max(maxX, fim.x);
    minY = Math.min(minY, fim.y);
    maxY = Math.max(maxY, fim.y);
  }

  const largura = maxX - minX;
  const altura = maxY - minY;
  const margem = Math.max(largura, altura, 1) * 0.1;

  const viewBox = [
    minX - margem,
    -maxY - margem,
    largura + 2 * margem,
    altura + 2 * margem,
  ];

  svg.setAttribute("viewBox", viewBox.join(" "));

  legenda.textContent = `${formato.format(largura)} × ${formato.format(
    altura
  )} mm`;

  const tituloSvg = document.createElementNS(svg.namespaceURI, "title");
  tituloSvg.id = "titulo-trajetoria";
  tituloSvg.textContent = "Trajetória do programa no plano XY";
  svg.replaceChildren(tituloSvg);

  const numeroSelecionado =
    lista.querySelector("li.selecionada")?.value;

  lista.replaceChildren();

  let botaoAnterior;
  let segmentoAnterior;

  for (const linha of linhas) {
    const { inicio, fim } = linha;
    let segmento;

    if (inicio.x !== fim.x || inicio.y !== fim.y) {
      segmento = document.createElementNS(svg.namespaceURI, "path");

      segmento.setAttribute(
        "d",
        `M ${inicio.x} ${-inicio.y} L ${fim.x} ${-fim.y}`
      );

      segmento.setAttribute("stroke", corDaProfundidade(fim.z));
      segmento.setAttribute("stroke-width", "2");
      segmento.setAttribute("vector-effect", "non-scaling-stroke");

      if (linha.tipo === "rapido") {
        segmento.setAttribute("stroke-dasharray", "5 4");
      }

      svg.append(segmento);
    }

    const item = document.createElement("li");
    item.value = linha.numero;

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "comando";
    botao.setAttribute("aria-pressed", "false");

    const codigo = document.createElement("code");
    codigo.textContent = linha.codigo;

    botao.append(codigo);
    item.append(botao);
    lista.append(item);

    botao.addEventListener("click", () => {
      if (botaoAnterior) {
        botaoAnterior.parentElement.classList.remove("selecionada");
        botaoAnterior.setAttribute("aria-pressed", "false");
      }

      if (segmentoAnterior) {
        segmentoAnterior.setAttribute("stroke", "#64748b");
        segmentoAnterior.setAttribute("stroke-width", "2");
      }

      item.classList.add("selecionada");
      botao.setAttribute("aria-pressed", "true");

      botaoAnterior = botao;
      segmentoAnterior = segmento;

      tituloPainel.textContent =
        `Linha ${linha.numero} · ${linha.codigo}`;

      if (segmento) {
        segmento.setAttribute("stroke", "#2563eb");
        segmento.setAttribute("stroke-width", "5");
        svg.append(segmento);

        const tipo =
          linha.tipo === "rapido"
            ? "Movimento rápido"
            : "Movimento linear";

        const comprimento = Math.hypot(
          fim.x - inicio.x,
          fim.y - inicio.y
        );

        const milimetros = comprimento.toLocaleString("pt-BR", {
          maximumFractionDigits: 2,
        });

        descricao.textContent =
          `${tipo} de ${mostrarPonto(inicio)} até ${mostrarPonto(
            fim
          )}. Comprimento no plano XY: ${milimetros} mm.`;
      } else if (linha.tipo === "comentario") {
        descricao.textContent =
          "Esta linha é um comentário e não gera movimento.";
      } else {
        descricao.textContent =
          `A ferramenta já está no ponto ${mostrarPonto(fim)}.`;
      }
    });
  }

  const linhaParaSelecionar =
    Array.from(lista.children).find(
      (item) => item.value === numeroSelecionado
    ) ?? lista.lastElementChild;

  linhaParaSelecionar.querySelector("button").click();
}

function atualizar() {
  try {
    const linhas = lerPrograma(programa.value);
    programa.setCustomValidity("");
    desenhar(linhas);
  } catch (erro) {
    programa.setCustomValidity(erro.message);
    programa.reportValidity();
  }
}

programa.addEventListener("input", () => {
  programa.setCustomValidity("");
});

botaoVisualizar.addEventListener("click", atualizar);

atualizar();