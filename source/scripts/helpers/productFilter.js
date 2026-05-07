export function setupProductFilter() {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const products = document.querySelectorAll("[data-category]");

  if (!filterButtons.length || !products.length) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");

      products.forEach((product) => {
        const shouldShow = selectedCategory === "todos" || product.dataset.category === selectedCategory;
        product.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}
