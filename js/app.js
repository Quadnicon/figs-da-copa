document.querySelectorAll("nav button").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");

    if (btn.dataset.tab === "index") renderIndex();
    if (btn.dataset.tab === "colecao") renderCollection();
    if (btn.dataset.tab === "trocas") renderTrocas();
    if (btn.dataset.tab === "pedidos") renderPedidos();
  };
});

function renderIndex() {
  const container = document.getElementById("index-cards");
  container.innerHTML = "";

  indexCards.forEach(c => {
    container.innerHTML += `
      <div class="card">
        <img src="${c.imagem}">
        <strong>${c.nome}</strong><br>
        ${c.pais}<br>
        <span class="badge">${c.raridade}</span>
      </div>
    `;
  });
}

function renderPedidos() {
  const pedidos = load("pedidos");
  const container = document.getElementById("pedidos-container");

  container.innerHTML = "";

  pedidos.forEach(p => {
    container.innerHTML += `
      <div class="info-box">
        Pedido #${p.id}<br>
        Pacote: ${p.pacote}<br>
        Status: ${p.status}
      </div>
    `;
  });
}

renderLoja();
renderIndex();
