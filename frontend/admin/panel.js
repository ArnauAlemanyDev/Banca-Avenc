
const acceso = document.querySelector("#acceso");
const clave = document.querySelector("#clave");
let estado = document.querySelector("#estado");
const panel = document.querySelector("#panel");
const registros = document.querySelector("#registros");
const salir = document.querySelector("#salir");
let token = "";

const tablaEventos = document.querySelector("#eventos");
const estadoEventos = document.querySelector("#estado-eventos");
const botonEventos = document.querySelector("#actualizar-eventos");
const formatoFecha = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "short",
  timeStyle: "medium",
});

async function cargarEventos() {
  const sesionActual = token;
  botonEventos.disabled = true;
  estadoEventos.textContent = "Cargando eventos…";

  try {
    const lista = await consultar("/api/events");
    if (token !== sesionActual) return;

    tablaEventos.replaceChildren();
    for (const evento of lista) {
      const fila = tablaEventos.insertRow();
      fila.insertCell().textContent = formatoFecha.format(new Date(evento.timestamp));
      fila.insertCell().textContent = evento.type;
      fila.insertCell().textContent = evento.id;
agregarDetalle(fila, evento.type, evento);

    }
    estadoEventos.textContent = `Eventos registrados: ${lista.length}`;
    document.querySelector("#total-visitas").textContent =
      lista.filter(evento => evento.type === "page_view").length;

    document.querySelector("#total-intentos").textContent =
      lista.filter(evento => evento.type === "login_attempt").length;
  } catch (error) {
    if (token === sesionActual) estadoEventos.textContent = error.message;
  } finally {
    if (token === sesionActual) botonEventos.disabled = false;
  }
}

botonEventos.addEventListener("click", cargarEventos);

const detalle = document.querySelector("#detalle");
const tituloDetalle = document.querySelector("#titulo-detalle");
const contenidoDetalle = document.querySelector("#contenido-detalle");

function cerrarDetalle() {
  detalle.hidden = true;
  contenidoDetalle.textContent = "";
}

document.querySelector("#cerrar-detalle").addEventListener("click", cerrarDetalle);

function agregarDetalle(fila, titulo, datos) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = "Ver JSON";
  boton.addEventListener("click", () => {
    tituloDetalle.textContent = titulo;
    contenidoDetalle.textContent = JSON.stringify(datos, null, 2);
    detalle.hidden = false;
    detalle.scrollIntoView({ block: "nearest" });
  });
  fila.insertCell().append(boton);
}

function agregarAnalisis(fila, registro) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = "Analizar";

  boton.addEventListener("click", async () => {
    const sesionActual = token;
    boton.disabled = true;
    try {
      const ruta = `/api/analysis/password?id=${encodeURIComponent(registro.id)}`;
      const { analysis } = await consultar(ruta);
      if (token !== sesionActual) return;

      tituloDetalle.textContent = `Análisis PASS de ${registro.username}`;
      contenidoDetalle.textContent = [
        `Longitud: ${analysis.length} caracteres`,
        `Puntuación: ${analysis.score}/5`,
        `Valoración: ${analysis.strength}`,
        `Recomendaciones: ${analysis.recommendations.join(" ") || "Ninguna según las reglas de la práctica."}`,
      ].join("\n");
      detalle.hidden = false;
      detalle.scrollIntoView({ block: "nearest" });
    } catch (error) {
      if (token === sesionActual) estado.textContent = error.message;
    } finally {
      boton.disabled = false;
    }
  });

  fila.insertCell().append(boton);
}

const tablaOsint = document.querySelector("#correlaciones");
const estadoOsint = document.querySelector("#estado-osint");

async function cargarOsint() {
  const sesionActual = token;
  estadoOsint.textContent = "Cargando correlaciones…";

  try {
    const { correlations } = await consultar("/api/osint");
    if (token !== sesionActual) return;

    tablaOsint.replaceChildren();
    for (const resultado of correlations) {
      const fila = tablaOsint.insertRow();
      fila.insertCell().textContent = resultado.username;
      fila.insertCell().textContent = resultado.profile;
      fila.insertCell().textContent = resultado.matchedAlias ?? "Sin coincidencia";
      fila.insertCell().textContent = resultado.correlationStrength;
    }
    estadoOsint.textContent = `Correlaciones: ${correlations.length}`;
  } catch (error) {
    if (token === sesionActual) estadoOsint.textContent = error.message;
  }
}

const entry = document.querySelector("#admin-entry");
const workspace = document.querySelector("#admin-workspace");

function cambiarVista(enPanel) {
  entry.hidden = enPanel;
  workspace.hidden = !enPanel;
  panel.hidden = !enPanel;
  estado.textContent = "";
  estado = document.querySelector(enPanel ? "#panel-status" : "#estado");
  (enPanel ? document.querySelector("#workspace-title") : clave).focus();
}

function mostrarAcceso() {
cerrarDetalle();
  document.querySelector("#total-usuarios").textContent = "—";
  document.querySelector("#total-visitas").textContent = "—";
  document.querySelector("#total-intentos").textContent = "—";
tablaOsint.replaceChildren();
estadoOsint.textContent = "";
  token = "";
  registros.replaceChildren();
  tablaEventos.replaceChildren();
  estadoEventos.textContent = "";
  cambiarVista(false);
}

async function consultar(ruta, opciones = {}) {
  const headers = new Headers(opciones.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const respuesta = await fetch(ruta, { ...opciones, headers });
  const datos = await respuesta.json();
  if (!respuesta.ok) {
    if (respuesta.status === 401) mostrarAcceso();
    throw new Error(datos.error || `HTTP ${respuesta.status}`);
  }
  return datos;
}

acceso.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const boton = acceso.querySelector("button");
  boton.disabled = true;
  estado.textContent = "Abriendo el panel…";

  try {
    const sesion = await consultar("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: clave.value }),
    });
    token = sesion.token;
    clave.value = "";
    cambiarVista(true);
    salir.disabled = true;

    const lista = await consultar("/api/records");
    registros.replaceChildren();
document.querySelector("#total-usuarios").textContent = lista.length;
    for (const registro of lista) {
      const fila = registros.insertRow();
      fila.insertCell().textContent = registro.username;
      fila.insertCell().textContent = registro.id;
agregarDetalle(fila, registro.username, registro);
agregarAnalisis(fila, registro);
    }
    estado.textContent = `Registros sintéticos: ${lista.length}`;
    await cargarEventos();
if (token) await cargarOsint();
  } catch (error) {
    estado.textContent = error.message;
  } finally {
    boton.disabled = false;
    salir.disabled = false;
  }
});

salir.addEventListener("click", async () => {
  salir.disabled = true;
  try {
    await consultar("/api/admin/logout", { method: "POST" });
    mostrarAcceso();
    estado.textContent = "Sesión cerrada.";
  } catch (error) {
    estado.textContent = error.message;
  } finally {
    salir.disabled = false;
  }
});
