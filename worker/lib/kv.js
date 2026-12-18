/**
 * lib/kv.js
 * Helpers finos sobre los bindings de KV. Cada función recibe el binding
 * explícitamente (env.EVENTS_KV o env.CREDENTIALS_KV) para que cada ruta
 * solo pueda tocar el namespace que le corresponde — nunca se mezclan aquí.
 */

export async function putJSON(binding, key, value) {
  await binding.put(key, JSON.stringify(value));
}

export async function getJSON(binding, key) {
  const raw = await binding.get(key);
  return raw ? JSON.parse(raw) : null;
}

export async function deleteKey(binding, key) {
  await binding.delete(key);
}

/**
 * Lista todos los valores de un namespace (paginando si hace falta).
 * Para esta práctica el volumen es pequeño, así que no se pagina en el
 * uso real, pero la función soporta cursor por si crece el dataset.
 */
export async function listAllJSON(binding) {
  const results = [];
  let cursor;
  do {
    const page = await binding.list({ cursor });
    for (const { name } of page.keys) {
      const raw = await binding.get(name);
      if (raw) results.push(JSON.parse(raw));
    }
    cursor = page.cursor;
  } while (cursor);
  return results;
}
