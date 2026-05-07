const navItems = [
  { page: "inicio", label: "Inicio", href: "index.html" },
  { page: "servicios", label: "Servicios", href: "servicios.html" },
  { page: "productos", label: "Productos", href: "productos.html" },
  { page: "nosotros", label: "Nosotros", href: "nosotros.html" },
  { page: "contacto", label: "Contacto", href: "contacto.html" }
];

export function renderHeader(currentPage) {
  const target = document.querySelector('[data-component="header"]');

  if (!target) {
    return;
  }

  const links = navItems
    .map((item) => {
      const activeClass = item.page === currentPage ? " is-active" : "";
      return `<a class="nav__link${activeClass}" href="${item.href}">${item.label}</a>`;
    })
    .join("");

  target.innerHTML = `
    <header class="site-header">
      <div class="site-header__inner container">
        <a class="brand" href="index.html" aria-label="Ir al inicio de VerdeMente Market">
          <span class="brand__mark">V</span>
          <span>VerdeMente</span>
        </a>
        <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" data-menu-toggle>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav class="nav" data-nav>
          ${links}
        </nav>
      </div>
    </header>
  `;
}
