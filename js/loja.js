const pacotes = [
  { nome: "Pacote Bronze", qtd: 5 },
  { nome: "Pacote Prata", qtd: 10 },
  { nome: "Pacote Ouro", qtd: 20 }
];

function renderLoja() {
  const loja = document.getElementById("loja-container");
  loja.innerHTML = "";

  pacotes.forEach(p => {
    loja.innerHTML += `
      <div class="info-box">
        <strong>${p.nome}</strong><br>
        ${p.qtd} cartas<br>
        <button class="btn btn-primary" onclick="comprarPacote('${p.nome}')">Comprar</button>
      </div>
    `;
  });
}

function comprarPacote(nome) {
  const pedidos = load("pedidos");

  pedidos.push({
    id: Date.now(),
    pacote: nome,
    status: "Aguardando envio"
  });

  save("pedidos", pedidos);
  renderPedidos();
}
