/**
 * routes/events.js
 * POST /api/events -> publico (lo llama el frontend). Guarda el tipo de evento y genera el ID y la fecha en el servidor.
 * GET  /api/events -> protegido, usado por el panel admin.
 */

import { putJSON, listAllJSON } from "../lib/kv.js";
import { requireAuth } from "../lib/auth.js";

const ALLOWED_TYPES = [
  "login_attempt",
  "password_recovery_click",
  "help_click",
  "page_view",
];

export async function handleCreateEvent(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "JSON invalido" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { type } = body || {};
  if (!ALLOWED_TYPES.includes(type)) {
    return new Response(JSON.stringify({ error: "Tipo de evento no valido" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const event = {
    id: crypto.randomUUID(),
    type,
    timestamp: new Date().toISOString(),
    meta: {},
  };

  await putJSON(env.EVENTS_KV, event.id, event);

  return new Response(JSON.stringify({ ok: true, id: event.id }), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}

export async function handleListEvents(request, env) {
  const authError = await requireAuth(request, env);
  if (authError) return authError;

  const events = await listAllJSON(env.EVENTS_KV);
  events.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  return new Response(JSON.stringify(events), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
