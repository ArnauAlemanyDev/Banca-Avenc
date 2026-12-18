const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const registros = require("../data/seed-records.json");
const worker = path.join(__dirname, "../worker");
const cache = path.join(worker, ".wrangler");
fs.mkdirSync(cache, { recursive: true });
const entradas = registros.map(registro => ({
  key: registro.id,
  value: JSON.stringify(registro)
}));
fs.writeFileSync(path.join(cache, "demo-seed.json"), JSON.stringify(entradas));
try {
  fs.writeFileSync(path.join(worker, ".dev.vars"),
    'ADMIN_PASSWORD="' + crypto.randomBytes(24).toString("hex") + '"\n',
    { flag: "wx", mode: 0o600 });
} catch (error) {
  if (error.code !== "EEXIST") throw error;
}
