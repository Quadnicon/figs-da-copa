function renderTrocas() {
  const trocas = load("trocas");
  const container = document.getElementById("trocas-container");

  container.innerHTML = "";

  trocas.forEach(t => {
    container.innerHTML += `
      <div class="info-box">
        <strong>Proposta #${t.id}</strong><br>
        Oferecendo: ${t.oferecendo}<br>
        Querendo: ${t.querendo}<br>
        Status: ${t.status}
      </div>
    `;
  });
}

function criarTroca(oferecendo, querendo) {
  const trocas = load("trocas");

  trocas.push({
    id: Date.now(),
    oferecendo,
    querendo,
    status: "Pendente"
  });

  save("trocas", trocas);
  renderTrocas();
}
