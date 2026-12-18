<p align="right"><strong>EN</strong> · <a href="./README.es.md">ES</a></p>

# <img src="./docs/readme/header-en.png" width="100%" alt="Banca Avenc — Cybersecurity lab">

<p align="center"><a href="https://banca-avenc-laboratorio.arnau-alemany-espert.workers.dev/"><strong>Open the live demo ↗</strong></a> &nbsp; · &nbsp; <a href="./Guia-de-presentacion.pdf">Presentation guide (ES)</a></p>

## 01 · Overview

Banca Avenc is a fictional banking site built for a cybersecurity course. Follow a simulated sign-in from the browser to the event log, then explore how password analysis and alias matching work on three synthetic profiles. The interface and presentation guide are in Spanish.

## 02 · Explore the lab

| Surface | Try it |
| --- | --- |
| Public sign-in | Focus **DNI de prueba**, select **Usar datos de prueba** and change the final letter of `12345678Z` to see the validation message. Restore the sample with the same button. |
| Demo account | Select **Simular acceso** to see a fictional balance and three transactions. **Cerrar sesión** returns to the form. |
| Administration | Run the project locally to access **/admin/** with your own local password. Refresh the events, open the JSON for a sign-in attempt and compare the password score and alias match for a synthetic record. |

## 03 · Development decisions

- **Keep form values in the browser.** The DNI check validates eight digits and their control letter. The telemetry request sends only the event type. [Form logic](./frontend/js/ui.js) · [Event client](./frontend/js/events.js)
- **Trace an interaction end to end.** The Worker accepts four event types and assigns each event an ID and server timestamp. Those fields identify the same interaction in the admin panel. [Event route](./worker/routes/events.js)
- **Give each analysis a clear scope.** The password score counts five rules. The simulated OSINT check compares aliases against a fictional profile catalogue. [Password analysis](./worker/routes/analysis.js) · [Alias matching](./worker/routes/osint.js)

## 04 · Technical stack

| Layer | Implementation |
| --- | --- |
| Interface | HTML, CSS and vanilla JavaScript, with locally hosted Inter and JetBrains Mono fonts |
| API and hosting | Cloudflare Workers serves static assets and same-origin API routes |
| Storage | Separate Workers KV namespaces for synthetic records, events and admin sessions |
| Local tooling | Node.js, npm and Wrangler 4 |

## 05 · Run locally

With Git, Node.js 22.12 or later and npm installed, run:

```sh
git clone https://github.com/ArnauAlemanyDev/Banca-Avenc.git
cd Banca-Avenc
npm start
```

Open the URL printed by Wrangler, usually `http://127.0.0.1:8787`. Startup seeds the three sample records in local KV and creates `worker/.dev.vars` if needed. To open the local admin panel, append `/admin/` and use the local `ADMIN_PASSWORD` from that file. The first run requires internet access to obtain Wrangler.

<details>
<summary>Deploy to Cloudflare</summary>

For the original project, authenticate with Wrangler, verify the account and run `npm run deploy` from the repository root. The script selects the configuration in [worker/wrangler.toml](./worker/wrangler.toml). For a separate deployment, create three KV namespaces in your account, update the binding IDs, set the Worker name and configure its production `ADMIN_PASSWORD` secret. The local seed command populates local KV only.

</details>

## 06 · Repository structure

| Path | Contents |
| --- | --- |
| [frontend/](./frontend/) | Public sign-in, demo account and admin panel |
| [worker/](./worker/) | API routes, session management and deployment configuration |
| [data/](./data/) | Synthetic records, example events and schemas |
| [scripts/](./scripts/) | Local demo setup |
| [docs/readme/](./docs/readme/) | README artwork |

## 07 · Related project

[Zent-Web](https://github.com/ArnauAlemanyDev/Zent-Web) — a responsive service catalogue for a fictional IT consultancy, also built by Arnau Alemany.
