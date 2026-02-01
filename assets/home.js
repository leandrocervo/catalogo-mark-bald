// assets/home.js
(() => {
  const grid = document.getElementById("booksGrid");
  const searchInput = document.getElementById("searchInput");
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  if (!grid) {
    console.error("[home.js] #booksGrid não encontrado.");
    return;
  }

  const allBooks = window.BOOKS;
  if (!Array.isArray(allBooks) || allBooks.length === 0) {
    console.error("[home.js] window.BOOKS não carregou ou está vazio.");
    grid.innerHTML = `
      <div class="empty">
        <h2>Não foi possível carregar os livros</h2>
        <p>Verifique se <code>data.js</code> está carregando antes do <code>home.js</code>.</p>
      </div>
    `;
    return;
  }

  const books = allBooks.slice(0, 10);

  const escapeHtml = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[m]));

  function bookCard(b) {
    const href = `book.html?id=${encodeURIComponent(b.id)}`;

    return `
      <article class="card">
        <a class="card__link" href="${href}">
          <div class="card__media">
            <img src="${escapeHtml(b.cover)}" alt="Capa do livro ${escapeHtml(b.title)}" loading="lazy" />
          </div>

          <div class="card__body">
            <div class="badge">${escapeHtml(b.category || "Livro")}</div>
            <h3 class="card__title">${escapeHtml(b.title)}</h3>
            <p class="card__meta">por <strong>${escapeHtml(b.author || "")}</strong></p>
            <p class="card__desc">${escapeHtml(b.shortDescription || "")}</p>
            <span class="card__cta">Ver detalhes →</span>
          </div>
        </a>
      </article>
    `;
  }

  function render(list) {
    grid.innerHTML = list.map(bookCard).join("");
  }

  function filterBooks(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return books;
    return books.filter((x) =>
      (x.title || "").toLowerCase().includes(q) ||
      (x.author || "").toLowerCase().includes(q) ||
      (x.category || "").toLowerCase().includes(q)
    );
  }

  render(books);

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      render(filterBooks(e.target.value));
    });
  }
})();