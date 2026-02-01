// assets/book.js
(() => {
  const view = document.getElementById("bookView");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  if (!view) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const books = window.BOOKS || [];
  const book = books.find((b) => String(b.id) === String(id));

  if (!book) {
    view.innerHTML = `
      <div class="empty">
        <h1>Livro não encontrado</h1>
        <p>Volte para a página inicial e selecione um livro válido.</p>
        <a class="btn btn--primary" href="index.html">Ir para Home</a>
      </div>
    `;
    return;
  }

  document.title = `${book.title} — Detalhes`;

  const escapeHtml = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[m]));

  const buyUrl = (book.buyUrl && book.buyUrl.trim()) ? book.buyUrl : "https://www.amazon.com.br/";

  view.innerHTML = `
    <div class="book__grid">
      <div class="book__media">
        <img src="${escapeHtml(book.cover)}" alt="Capa do livro ${escapeHtml(book.title)}" />
      </div>

      <div class="book__content">
        <div class="badge">${escapeHtml(book.category || "Livro")}</div>
        <h1 class="book__title">${escapeHtml(book.title)}</h1>
        <p class="book__author">por <strong>${escapeHtml(book.author || "")}</strong></p>
        <p class="book__desc">${escapeHtml(book.description || book.shortDescription || "")}</p>

        <div class="book__actions">
          <a class="btn btn--primary" href="${escapeHtml(buyUrl)}" target="_blank" rel="noopener noreferrer">
            Comprar
          </a>
          <a class="btn btn--ghost" href="index.html">Ver outros livros</a>
        </div>
      </div>
    </div>
  `;
})();