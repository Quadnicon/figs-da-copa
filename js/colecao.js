function renderCollection() {
  const colecao = load("colecao");
  const container = document.getElementById("collection-cards");
  const summary = document.getElementById("collection-summary");

  container.innerHTML = "";

  summary.innerHTML = `
    Total: ${colecao.length} cartas
  `;

  colecao.forEach(c => {
    container.innerHTML += `
      <div class="card">
        <img src="${c.imagem}">
        <strong>${c.nome}</strong><br>
        Estado: ${c.estado}<br>
        <span class="badge">${c.raridade}</span>
      </div>
    `;
  });
}

function addManualCard() {
  const nome = document.getElementById("add-nome").value;
  const imagem = document.getElementById("add-img").value;
  const estado = document.getElementById("add-estado").value;
  const raridade = document.getElementById("add-raridade").value;
  const pais = document.getElementById("add-pais").value;

  const colecao = load("colecao");

  colecao.push({
    id: Date.now(),
    nome,
    imagem,
    estado,
    raridade,
    pais
  });

  save("colecao", colecao);
  renderCollection();
}
