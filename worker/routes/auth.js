/**
 * routes/auth.js
 * POST /api/admin/login  -> unico endpoint que no requiere sesion previa.
 * POST /api/admin/logout -> borra la sesion actual de SESSIONS_KV.
 */

import { createSession, destroySession } from "../lib/auth.js";

export async function handleLogin(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "JSON invalido" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { password } = body || {};
  if (typeof password !== "string" || password.length === 0) {
    return new Response(JSON.stringify({ error: "Falta la contrasena" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (password !== env.ADMIN_PASSWORD) {
    return new Response(JSON.stringify({ error: "Credenciales incorrectas" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const token = await createSession(env.SESSIONS_KV);
  return new Response(JSON.stringify({ token, expiresInHours: 8 }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function handleLogout(request, env) {
  const header = request.headers.get("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  await destroySession(env.SESSIONS_KV, token);
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
