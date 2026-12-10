const botaoContraste = document.querySelector("#botao-contraste");

function alternarContraste() {
  const contrasteAtivo = document.body.classList.toggle("alto-contraste");

     botaoContraste.setAttribute("aria-pressed", String(contrasteAtivo));
     botaoContraste.textContent = contrasteAtivo
       ? "Desativar contraste reforçado"
       : "Ativar contraste reforçado";
}

if (botaoContraste) {
  botaoContraste.addEventListener("click", alternarContraste);
}

const anoAtual = document.querySelector("#ano-atual");

if (anoAtual) {
  anoAtual.textContent = new Date().getFullYear();
}
