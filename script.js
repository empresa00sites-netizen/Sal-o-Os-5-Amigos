(() => {
  const form = document.getElementById("booking-form");
  const dateInput = document.getElementById("booking-date");
  const feedback = document.getElementById("form-feedback");
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");

  document.getElementById("year").textContent = new Date().getFullYear();
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = today;

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));

  form.addEventListener("submit", event => {
    event.preventDefault();
    const booking = Object.fromEntries(new FormData(form).entries());
    const bookings = JSON.parse(localStorage.getItem("os5amigos_demo") || "[]");
    bookings.push({ ...booking, id: Date.now(), createdAt: new Date().toISOString() });
    localStorage.setItem("os5amigos_demo", JSON.stringify(bookings));
    feedback.textContent = `Obrigado, ${booking.name}! O pedido de demonstração para ${booking.date}, às ${booking.time}, ficou registado neste navegador.`;
    feedback.className = "form-feedback success";
    form.reset();
    dateInput.min = today;
  });
})();
