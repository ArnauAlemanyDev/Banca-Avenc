<p align="right"><a href="./README.md">EN</a> · <strong>ES</strong></p>

# <img src="./docs/readme/header-es.png" width="100%" alt="Banca Avenc — Laboratorio de ciberseguridad">

<p align="center"><a href="https://banca-avenc-laboratorio.arnau-alemany-espert.workers.dev/"><strong>Abrir la demo ↗</strong></a> &nbsp; · &nbsp; <a href="./Guia-de-presentacion.pdf">Guía de presentación</a></p>

## 01 · El proyecto

Banca Avenc es una web bancaria ficticia desarrollada para el curso de especialización en Ciberseguridad. Permite seguir un intento de acceso desde el navegador hasta el registro de eventos y explorar cómo funcionan el análisis de contraseñas y la correlación de alias sobre tres perfiles sintéticos.

## 02 · Recorrido por el laboratorio

| Pantalla | Qué puedes probar |
| --- | --- |
| Acceso público | Pulsa **DNI de prueba**, elige **Usar datos de prueba** y cambia la última letra de `12345678Z` para ver el error de validación. Vuelve a cargar los datos con el mismo botón. |
| Cuenta de prueba | Pulsa **Simular acceso** para ver el saldo ficticio y tres movimientos. **Cerrar sesión** devuelve al formulario. |
| Administración | Arranca el proyecto en local y entra en **/admin/** con tu clave local. Actualiza los eventos, abre el JSON de un intento y consulta la puntuación de contraseña y la coincidencia de alias de un registro sintético. |

## 03 · Decisiones de desarrollo

- **Validación en el navegador.** El formulario comprueba las ocho cifras del DNI y su letra de control. La petición de telemetría envía únicamente el tipo de evento. [Formulario](./frontend/js/ui.js) · [Cliente de eventos](./frontend/js/events.js)
- **Seguimiento de una interacción.** El Worker admite cuatro tipos de evento y asigna un identificador y una fecha a cada uno. Ambos aparecen en el panel para localizar la interacción observada. [Ruta de eventos](./worker/routes/events.js)
- **Análisis reproducible.** La puntuación de contraseña suma cinco reglas. La simulación OSINT compara alias con un catálogo de perfiles ficticios. [Análisis de contraseña](./worker/routes/analysis.js) · [Correlación de alias](./worker/routes/osint.js)

## 04 · Tecnologías

| Capa | Implementación |
| --- | --- |
| Interfaz | HTML, CSS y JavaScript, con las fuentes Inter y JetBrains Mono alojadas en el proyecto |
| API y alojamiento | Cloudflare Workers sirve los archivos estáticos y la API bajo el mismo dominio |
| Almacenamiento | Tres espacios de Workers KV para registros sintéticos, eventos y sesiones administrativas |
| Desarrollo local | Node.js, npm y Wrangler 4 |

## 05 · Arranque local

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

## 06 · Estructura del repositorio

| Ruta | Contenido |
| --- | --- |
| [frontend/](./frontend/) | Acceso público, cuenta ficticia y panel de administración |
| [worker/](./worker/) | API, gestión de sesiones y configuración del despliegue |
| [data/](./data/) | Registros sintéticos, ejemplos de eventos y esquemas |
| [scripts/](./scripts/) | Preparación de la demo local |
| [docs/readme/](./docs/readme/) | Cabeceras de los README |

## 07 · Proyecto relacionado

[Zent-Web](https://github.com/ArnauAlemanyDev/Zent-Web) — catálogo de servicios adaptable a móvil para una consultora informática ficticia, también desarrollado por Arnau Alemany.
