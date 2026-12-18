/**
 * lib/auth.js
 * Autenticación admin con sesiones en KV (SESSIONS_KV).
 *
 * - env.ADMIN_PASSWORD (secret): la contraseña única de administrador.
 * - SESSIONS_KV: namespace independiente que solo guarda
 *     token (clave aleatoria opaca) -> { createdAt }
 *   con expiración nativa de KV (expirationTtl), así que las sesiones
 *   caducadas desaparecen solas sin limpieza manual.
 */

const SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 horas

/** Genera un token opaco aleatorio (no es JWT, no lleva payload legible). */
function generateToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Crea la sesion en KV y devuelve el token al que corresponde. */
export async function createSession(sessionsKv) {
  const token = generateToken();
  await sessionsKv.put(
    token,
    JSON.stringify({ createdAt: new Date().toISOString() }),
    { expirationTtl: SESSION_TTL_SECONDS }
  );
  return token;
}

/** true si el token existe en SESSIONS_KV (y por tanto no ha caducado). */
export async function isValidSession(sessionsKv, token) {
  if (!token) return false;
  const raw = await sessionsKv.get(token);
  return raw !== null;
}

/** Middleware simple: devuelve Response 401 si la sesion no es valida. */
export async function requireAuth(request, env) {
  const header = request.headers.get("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  const ok = await isValidSession(env.SESSIONS_KV, token);
  if (!ok) {
    return new Response(JSON.stringify({ error: "No autorizado" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  return null; // null = autorizado, sigue
}

/** Cierre de sesion explicito: borra el token de KV antes de que caduque. */
export async function destroySession(sessionsKv, token) {
  if (token) await sessionsKv.delete(token);
}
