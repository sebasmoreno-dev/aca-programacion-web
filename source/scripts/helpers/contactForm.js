const validators = {
  name(value) {
    return value.trim().length >= 3 ? "" : "Ingresa un nombre de mínimo 3 caracteres.";
  },
  email(value) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value.trim()) ? "" : "Ingresa un correo válido.";
  },
  service(value) {
    return value ? "" : "Selecciona un servicio de interés.";
  },
  message(value) {
    return value.trim().length >= 10 ? "" : "El mensaje debe tener mínimo 10 caracteres.";
  }
};

function setFieldError(field, message) {
  const wrapper = field.closest(".form-field");
  const helper = wrapper.querySelector("small");

  wrapper.classList.toggle("has-error", Boolean(message));
  helper.textContent = message;
}

export function setupContactForm() {
  const form = document.querySelector("#contactForm");
  const status = document.querySelector("#formStatus");

  if (!form || !status) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = Array.from(form.elements).filter((element) => validators[element.name]);
    let isValid = true;

    fields.forEach((field) => {
      const errorMessage = validators[field.name](field.value);
      setFieldError(field, errorMessage);

      if (errorMessage) {
        isValid = false;
      }
    });

    if (!isValid) {
      status.textContent = "Revisa los campos marcados antes de enviar.";
      return;
    }

    const request = Object.fromEntries(new FormData(form).entries());
    localStorage.setItem("verdemente-last-request", JSON.stringify(request));
    form.reset();
    status.textContent = "Solicitud registrada correctamente. Te contactaremos pronto.";
  });
}
