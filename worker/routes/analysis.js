/**
 * routes/analysis.js
 * GET /api/analysis/password?id=<id> -> protegido.
 * Analiza la robustez de la contrasena de un registro sintetico concreto
 * de CREDENTIALS_KV (nunca de datos introducidos en el formulario, que
 * no se transmiten en ningun momento).
 */

import { getJSON } from "../lib/kv.js";
import { requireAuth } from "../lib/auth.js";

function analyzePassword(password) {
  const length = password.length;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  let score = 0;
  if (length >= 8) score++;
  if (length >= 12) score++;
  if (hasUpper && hasLower) score++;
  if (hasNumber) score++;
  if (hasSpecial) score++;

  const levels = ["muy debil", "debil", "aceptable", "fuerte", "muy fuerte", "excelente"];
  const strength = levels[Math.min(score, levels.length - 1)];

  const recommendations = [];
  if (length < 12) recommendations.push("Usa al menos 12 caracteres.");
  if (!hasUpper || !hasLower) recommendations.push("Combina mayusculas y minusculas.");
  if (!hasNumber) recommendations.push("Incluye al menos un numero.");
  if (!hasSpecial) recommendations.push("Incluye al menos un caracter especial.");

  return {
    length,
    hasUpper,
    hasLower,
    hasNumber,
    hasSpecial,
    score,
    strength,
    recommendations,
  };
}

export async function handlePasswordAnalysis(request, env, id) {
  const authError = await requireAuth(request, env);
  if (authError) return authError;

  if (!id) {
    return new Response(JSON.stringify({ error: "Falta el parametro id" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const record = await getJSON(env.CREDENTIALS_KV, id);
  if (!record) {
    return new Response(JSON.stringify({ error: "Registro no encontrado" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  const analysis = analyzePassword(record.password);

  return new Response(
    JSON.stringify({ id: record.id, username: record.username, analysis }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
