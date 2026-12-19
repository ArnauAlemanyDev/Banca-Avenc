<p align="right"><a href="./README.md">EN</a> · <strong>ES</strong></p>

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/header-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/header-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/header-es-dark.svg">
  <img src="docs/readme/generated/header-es-light.svg" alt="Banca Avenc — Laboratorio de ciberseguridad" width="100%">
</picture>

<a href="https://banca-avenc-laboratorio.arnau-alemany-espert.workers.dev/">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/demo-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/demo-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/demo-es-dark.svg">
  <img src="docs/readme/generated/demo-es-light.svg" alt="DEMO EN LÍNEA — Explorar el simulador bancario" width="100%">
</picture>
</a>

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-1-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-1-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-1-es-dark.svg">
  <img src="docs/readme/generated/section-1-es-light.svg" alt="01 — El proyecto" width="100%">
</picture>
</h3>

Banca Avenc es una web bancaria ficticia desarrollada para el curso de especialización en Ciberseguridad. Permite seguir un intento de acceso desde el navegador hasta el registro de eventos y explorar cómo funcionan el análisis de contraseñas y la correlación de alias sobre tres perfiles sintéticos.

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-2-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-2-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-2-es-dark.svg">
  <img src="docs/readme/generated/section-2-es-light.svg" alt="02 — Recorrido por el laboratorio" width="100%">
</picture>
</h3>

<a href="https://banca-avenc-laboratorio.arnau-alemany-espert.workers.dev/">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-1-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/lab-1-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-1-es-dark.svg">
  <img src="docs/readme/generated/lab-1-es-light.svg" alt="Acceso público — Validar un DNI de prueba" width="100%">
</picture>
</a>

Pulsa **DNI de prueba**, elige **Usar datos de prueba** y cambia la última letra de `12345678Z` para ver el error de validación. Vuelve a cargar los datos con el mismo botón.

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-2-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/lab-2-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-2-es-dark.svg">
  <img src="docs/readme/generated/lab-2-es-light.svg" alt="Cuenta de prueba — Consultar el saldo y los movimientos" width="100%">
</picture>

Pulsa **Simular acceso** para ver el saldo ficticio y tres movimientos. **Cerrar sesión** devuelve al formulario.

<a href="https://banca-avenc-laboratorio.arnau-alemany-espert.workers.dev/admin/">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-3-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/lab-3-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-3-es-dark.svg">
  <img src="docs/readme/generated/lab-3-es-light.svg" alt="Administración — Revisar eventos y perfiles sintéticos" width="100%">
</picture>
</a>

Arranca el proyecto en local y entra en **/admin/** con tu clave local. Actualiza los eventos, abre el JSON de un intento y consulta la puntuación de contraseña y la coincidencia de alias de un registro sintético.

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-3-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-3-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-3-es-dark.svg">
  <img src="docs/readme/generated/section-3-es-light.svg" alt="03 — Decisiones de desarrollo" width="100%">
</picture>
</h3>

- **Validación en el navegador.** El formulario comprueba las ocho cifras del DNI y su letra de control. La petición de telemetría envía únicamente el tipo de evento. [Formulario](./frontend/js/ui.js) · [Cliente de eventos](./frontend/js/events.js)
- **Seguimiento de una interacción.** El Worker admite cuatro tipos de evento y asigna un identificador y una fecha a cada uno. Ambos aparecen en el panel para localizar la interacción observada. [Ruta de eventos](./worker/routes/events.js)
- **Análisis reproducible.** La puntuación de contraseña suma cinco reglas. La simulación OSINT compara alias con un catálogo de perfiles ficticios. [Análisis de contraseña](./worker/routes/analysis.js) · [Correlación de alias](./worker/routes/osint.js)

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-4-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-4-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-4-es-dark.svg">
  <img src="docs/readme/generated/section-4-es-light.svg" alt="04 — Tecnologías" width="100%">
</picture>
</h3>

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/stack-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/stack-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/stack-es-dark.svg">
  <img src="docs/readme/generated/stack-es-light.svg" alt="HTML, CSS, JavaScript · Cloudflare Workers · Workers KV · Node.js y Wrangler" width="100%">
</picture>

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-5-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-5-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-5-es-dark.svg">
  <img src="docs/readme/generated/section-5-es-light.svg" alt="05 — Arranque local" width="100%">
</picture>
</h3>

Con Git, Node.js 22.12 o posterior y npm instalados, ejecuta:

```sh
git clone https://github.com/ArnauAlemanyDev/Banca-Avenc.git
cd Banca-Avenc
npm start
```

Abre la dirección que indique Wrangler, normalmente `http://127.0.0.1:8787`. El arranque carga los tres registros de ejemplo en el KV local y crea `worker/.dev.vars` si hace falta. Para entrar en el admin, añade `/admin/` a la dirección y usa la clave local `ADMIN_PASSWORD` de ese archivo. El primer arranque requiere conexión para obtener Wrangler.

<details>
<summary>Despliegue en Cloudflare</summary>

Para actualizar el proyecto original, autentícate con Wrangler, comprueba la cuenta y ejecuta `npm run deploy` desde la raíz. El comando usa [worker/wrangler.toml](./worker/wrangler.toml). Para un despliegue propio, crea tres espacios KV en tu cuenta, sustituye los identificadores, elige el nombre del Worker y configura su secreto de producción `ADMIN_PASSWORD`. El arranque local carga los datos de ejemplo en el KV local.

</details>

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-6-es-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-6-es-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-6-es-dark.svg">
  <img src="docs/readme/generated/section-6-es-light.svg" alt="06 — Estructura del repositorio" width="100%">
</picture>
</h3>

| Ruta | Contenido |
| --- | --- |
| [frontend/](./frontend/) | Acceso público, cuenta ficticia y panel de administración |
| [worker/](./worker/) | API, gestión de sesiones y configuración del despliegue |
| [data/](./data/) | Registros sintéticos, ejemplos de eventos y esquemas |
| [scripts/](./scripts/) | Preparación de la demo local |
| [docs/readme/](./docs/readme/) | Cabeceras de los README |
