const form = document.querySelector("#requestForm");
const note = document.querySelector("#formNote");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const dates = String(data.get("dates") || "даты уточнить").trim();
  const guests = String(data.get("guests") || "").trim();
  const wish = String(data.get("wish") || "").trim();

  const message = [
    "Здравствуйте! Хочу оставить заявку на отдых в «Дом у леса».",
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Даты: ${dates || "даты уточнить"}`,
    `Гости: ${guests}`,
    wish ? `Пожелания: ${wish}` : "Пожелания: подскажите свободные варианты",
  ].join("\n");

  const url = `https://wa.me/79611116918?text=${encodeURIComponent(message)}`;
  note.textContent = "Заявка подготовлена. Открываем WhatsApp, чтобы вы могли отправить сообщение.";
  window.open(url, "_blank", "noopener,noreferrer");
});
