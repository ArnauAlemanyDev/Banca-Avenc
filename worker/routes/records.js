/**
 * routes/records.js
 * Gestion del dataset sintetico (CREDENTIALS_KV). Todo protegido: este
 * dataset lo mantiene el equipo de la practica, nunca el formulario
 * publico.
 *
 * GET    /api/records       -> lista todos los registros
 * POST   /api/records       -> anade un registro sintetico nuevo
 * DELETE /api/records/:id   -> elimina un registro de prueba
 */

import { putJSON, listAllJSON, deleteKey } from "../lib/kv.js";
import { requireAuth } from "../lib/auth.js";

export async function handleListRecords(request, env) {
  const authError = await requireAuth(request, env);
  if (authError) return authError;

  const records = await listAllJSON(env.CREDENTIALS_KV);
  return new Response(JSON.stringify(records), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function handleCreateRecord(request, env) {
  const authError = await requireAuth(request, env);
  if (authError) return authError;

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "JSON invalido" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { username, password, profileRef } = body || {};
  if (typeof username !== "string" || typeof password !== "string") {
    return new Response(
      JSON.stringify({ error: "Faltan username o password" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const record = {
    id: crypto.randomUUID(),
    username,
    password,
    createdAt: new Date().toISOString(),
    isSynthetic: true,
    ...(profileRef ? { profileRef } : {}),
  };

  await putJSON(env.CREDENTIALS_KV, record.id, record);

  return new Response(JSON.stringify(record), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}

export async function handleDeleteRecord(request, env, id) {
  const authError = await requireAuth(request, env);
  if (authError) return authError;

  await deleteKey(env.CREDENTIALS_KV, id);
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
