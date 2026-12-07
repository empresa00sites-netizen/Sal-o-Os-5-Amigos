(() => {
  const list = document.getElementById("booking-list");
  const count = document.getElementById("count");
  const clear = document.getElementById("clear");

  function render() {
    const bookings = JSON.parse(localStorage.getItem("os5amigos_demo") || "[]").slice().reverse();
    count.textContent = `${bookings.length} ${bookings.length === 1 ? "pedido" : "pedidos"}`;
    list.replaceChildren();
    if (!bookings.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const title = document.createElement("strong");
      title.textContent = "Ainda não há pedidos.";
      empty.append(title, document.createTextNode("Faz uma marcação na página inicial para veres como aparece aqui."));
      list.append(empty);
      return;
    }
    bookings.forEach(booking => {
      const card = document.createElement("article");
      card.className = "admin-card";
      const details = document.createElement("div");
      const title = document.createElement("h2");
      title.textContent = booking.name;
      details.append(title);
      [`${booking.service}`, `Telemóvel: ${booking.phone}`, booking.notes ? `Observações: ${booking.notes}` : ""].filter(Boolean).forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        details.append(p);
      });
      const meta = document.createElement("div");
      meta.className = "admin-meta";
      const date = document.createElement("p");
      date.className = "admin-date";
      date.textContent = `${booking.date} · ${booking.time}`;
      const label = document.createElement("span");
      label.className = "demo-label";
      label.textContent = "Pedido de teste";
      meta.append(date, label);
      card.append(details, meta);
      list.append(card);
    });
  }

  clear.addEventListener("click", () => {
    if (confirm("Queres apagar todos os pedidos de demonstração guardados neste navegador?")) {
      localStorage.removeItem("os5amigos_demo");
      render();
    }
  });
  render();
})();
