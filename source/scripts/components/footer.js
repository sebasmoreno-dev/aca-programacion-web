export function renderFooter() {
  const target = document.querySelector('[data-component="footer"]');

  if (!target) {
    return;
  }

  const currentYear = new Date().getFullYear();

  target.innerHTML = `
    <footer class="site-footer">
      <div class="site-footer__inner container">
        <div>
          <strong>VerdeMente Market</strong>
          <p>Proyecto de Aula Entrega Final - Programación Web.</p>
          <p>&copy; ${currentYear} VerdeMente Market.</p>
        </div>
        <div class="site-footer__links">
          <a href="servicios.html">Servicios</a>
          <a href="productos.html">Productos</a>
          <a href="contacto.html">Contacto</a>
        </div>
      </div>
    </footer>
  `;
}
