function validarDni(valor) {
  if (!valor) return "Introduce un DNI de prueba.";
  if (!/^[0-9]{8}[A-Za-z]$/.test(valor)) return "Escribe ocho cifras seguidas de una letra.";
  const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
  const indice = Number(valor.slice(0, 8)) % 23;
  return valor[8].toUpperCase() === letras[indice] ? "" : "La letra no corresponde al número.";
}

(function () {
  window.BancaAvencEvents.logEvent("page_view");
document.querySelectorAll("a[data-event]").forEach((enlace) => {
  enlace.addEventListener("click", (evento) => {
    evento.preventDefault();
    window.BancaAvencEvents.logEvent(enlace.dataset.event);
  });
});
  const form = document.getElementById("login-form");
  const dniInput = document.getElementById("dni");
  const passwordInput = document.getElementById("password");
  const dniError = document.getElementById("dni-error");
  const passwordError = document.getElementById("password-error");
  const status = document.getElementById("form-status");
  const toggleBtn = document.getElementById("toggle-password");

  // Mostrar / ocultar contraseña: solo cambia el atributo "type",
  // nunca accede al contenido del campo.
  toggleBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleBtn.setAttribute("aria-pressed", String(isHidden));
    toggleBtn.textContent = isHidden ? "Ocultar" : "Ver";
  });

  let demoPreparada = false;
  document.getElementById("rellenar-demo").addEventListener("click", () => {
    demoPreparada = true;
    dniInput.value = "12345678Z";
    passwordInput.value = "clave_de_prueba";
    dniError.hidden = true;
    dniInput.removeAttribute("aria-invalid");
    passwordError.hidden = true;
    status.textContent = "Datos de prueba preparados. Pulsa Simular acceso.";
  });

  window.addEventListener("pageshow", () => {
    form.querySelector('[type="submit"]').disabled = false;
    status.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Nunca se envía el formulario de verdad.

    const mensajeDni = validarDni(dniInput.value);
    dniError.textContent = mensajeDni;
    dniError.hidden = !mensajeDni;
    dniInput.setAttribute("aria-invalid", String(Boolean(mensajeDni)));
    passwordError.hidden = demoPreparada;
    if (mensajeDni || !demoPreparada) {
      status.textContent = demoPreparada ? "" : "Pulsa Usar datos de prueba para cargar la clave ficticia.";
      if (mensajeDni) dniInput.focus();
      else passwordInput.focus();
      return;
    }

    // Registramos únicamente un evento de telemetría (sin credenciales).
    if (window.BancaAvencEvents) {
      window.BancaAvencEvents.logEvent("login_attempt", {
        timestamp: new Date().toISOString(),
      });
    }

    try {
      sessionStorage.setItem("avenc.demo.activa", "1");
    } catch {
      status.textContent = "Los datos son correctos, pero el navegador bloquea el almacenamiento de sesión. Permite el almacenamiento de sesión para esta demo.";
      return;
    }
    status.textContent = "Acceso correcto. Abriendo tu cuenta de prueba…";
    form.querySelector('[type="submit"]').disabled = true;
    demoPreparada = false;
    form.reset();
    window.location.assign("./home.html");
  });
})();
