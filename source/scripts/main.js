import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { setupMobileMenu } from "./helpers/menu.js";
import { setupProductFilter } from "./helpers/productFilter.js";
import { setupContactForm } from "./helpers/contactForm.js";

const currentPage = document.body.dataset.page;

renderHeader(currentPage);
renderFooter();
setupMobileMenu();
setupProductFilter();
setupContactForm();
