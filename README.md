<p align="right"><strong>EN</strong> · <a href="./README.es.md">ES</a></p>

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/header-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/header-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/header-en-dark.svg">
  <img src="docs/readme/generated/header-en-light.svg" alt="Banca Avenc — Cybersecurity lab" width="100%">
</picture>

<a href="https://banca-avenc-laboratorio.arnau-alemany-espert.workers.dev/">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/demo-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/demo-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/demo-en-dark.svg">
  <img src="docs/readme/generated/demo-en-light.svg" alt="LIVE DEMO — Explore the banking simulator" width="100%">
</picture>
</a>

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-1-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-1-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-1-en-dark.svg">
  <img src="docs/readme/generated/section-1-en-light.svg" alt="01 — Overview" width="100%">
</picture>
</h3>

Banca Avenc is a fictional banking site built for a cybersecurity course. Follow a simulated sign-in from the browser to the event log, then explore how password analysis and alias matching work on three synthetic profiles. The interface is in Spanish.

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-2-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-2-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-2-en-dark.svg">
  <img src="docs/readme/generated/section-2-en-light.svg" alt="02 — Explore the lab" width="100%">
</picture>
</h3>

<a href="https://banca-avenc-laboratorio.arnau-alemany-espert.workers.dev/">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-1-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/lab-1-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-1-en-dark.svg">
  <img src="docs/readme/generated/lab-1-en-light.svg" alt="Public sign-in — Validate a sample DNI" width="100%">
</picture>
</a>

Focus **DNI de prueba**, select **Usar datos de prueba** and change the final letter of `12345678Z` to see the validation message. Restore the sample with the same button.

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-2-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/lab-2-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-2-en-dark.svg">
  <img src="docs/readme/generated/lab-2-en-light.svg" alt="Demo account — Explore the balance and transactions" width="100%">
</picture>

Select **Simular acceso** to see a fictional balance and three transactions. **Cerrar sesión** returns to the form.

<a href="https://banca-avenc-laboratorio.arnau-alemany-espert.workers.dev/admin/">
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-3-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/lab-3-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/lab-3-en-dark.svg">
  <img src="docs/readme/generated/lab-3-en-light.svg" alt="Administration — Inspect events and synthetic profiles" width="100%">
</picture>
</a>

Run the project locally to access **/admin/** with your own local password. Refresh the events, open the JSON for a sign-in attempt and compare the password score and alias match for a synthetic record.

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-3-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-3-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-3-en-dark.svg">
  <img src="docs/readme/generated/section-3-en-light.svg" alt="03 — Development decisions" width="100%">
</picture>
</h3>

- **Keep form values in the browser.** The DNI check validates eight digits and their control letter. The telemetry request sends only the event type. [Form logic](./frontend/js/ui.js) · [Event client](./frontend/js/events.js)
- **Trace an interaction end to end.** The Worker accepts four event types and assigns each event an ID and server timestamp. Those fields identify the same interaction in the admin panel. [Event route](./worker/routes/events.js)
- **Give each analysis a clear scope.** The password score counts five rules. The simulated OSINT check compares aliases against a fictional profile catalogue. [Password analysis](./worker/routes/analysis.js) · [Alias matching](./worker/routes/osint.js)

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-4-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-4-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-4-en-dark.svg">
  <img src="docs/readme/generated/section-4-en-light.svg" alt="04 — Technical stack" width="100%">
</picture>
</h3>

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/stack-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/stack-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/stack-en-dark.svg">
  <img src="docs/readme/generated/stack-en-light.svg" alt="HTML, CSS, JavaScript · Cloudflare Workers · Workers KV · Node.js and Wrangler" width="100%">
</picture>

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-5-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-5-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-5-en-dark.svg">
  <img src="docs/readme/generated/section-5-en-light.svg" alt="05 — Run locally" width="100%">
</picture>
</h3>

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

<h3>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/readme/generated/section-6-en-dark-m.svg">
  <source media="(max-width: 600px)" srcset="docs/readme/generated/section-6-en-light-m.svg">
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/generated/section-6-en-dark.svg">
  <img src="docs/readme/generated/section-6-en-light.svg" alt="06 — Repository structure" width="100%">
</picture>
</h3>

| Path | Contents |
| --- | --- |
| [frontend/](./frontend/) | Public sign-in, demo account and admin panel |
| [worker/](./worker/) | API routes, session management and deployment configuration |
| [data/](./data/) | Synthetic records, example events and schemas |
| [scripts/](./scripts/) | Local demo setup |
| [docs/readme/](./docs/readme/) | README artwork |
