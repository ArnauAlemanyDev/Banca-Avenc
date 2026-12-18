/**
 * index.js
 * Router principal. Toda la logica vive en routes/ y lib/; aqui solo se
 * despacha segun metodo + ruta y se gestiona CORS para el frontend.
 */

import { handleLogin, handleLogout } from "./routes/auth.js";
import { handleCreateEvent, handleListEvents } from "./routes/events.js";
import {
  handleListRecords,
  handleCreateRecord,
  handleDeleteRecord,
} from "./routes/records.js";
import { handlePasswordAnalysis } from "./routes/analysis.js";
import { handleOsint } from "./routes/osint.js";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
};

function withCors(response) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(CORS_HEADERS)) {
    headers.set(key, value);
  }
  return new Response(response.body, { status: response.status, headers });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const { pathname } = url;
    const { method } = request;

    try {
      // --- Auth ---
      if (pathname === "/api/admin/login" && method === "POST") {
        return withCors(await handleLogin(request, env));
      }
      if (pathname === "/api/admin/logout" && method === "POST") {
        return withCors(await handleLogout(request, env));
      }

      // --- Eventos ---
      if (pathname === "/api/events" && method === "POST") {
        return withCors(await handleCreateEvent(request, env));
      }
      if (pathname === "/api/events" && method === "GET") {
        return withCors(await handleListEvents(request, env));
      }

      // --- Registros sinteticos ---
      if (pathname === "/api/records" && method === "GET") {
        return withCors(await handleListRecords(request, env));
      }
      if (pathname === "/api/records" && method === "POST") {
        return withCors(await handleCreateRecord(request, env));
      }
      const recordMatch = pathname.match(/^\/api\/records\/([^/]+)$/);
      if (recordMatch && method === "DELETE") {
        return withCors(await handleDeleteRecord(request, env, recordMatch[1]));
      }

      // --- Analisis de contrasenas ---
      if (pathname === "/api/analysis/password" && method === "GET") {
        const id = url.searchParams.get("id");
        return withCors(await handlePasswordAnalysis(request, env, id));
      }

      // --- OSINT simulado ---
      if (pathname === "/api/osint" && method === "GET") {
        return withCors(await handleOsint(request, env));
      }

      return withCors(
        new Response(JSON.stringify({ error: "Ruta no encontrada" }), {
          status: 404,
          headers: { "Content-Type": "application/json" },
        })
      );
    } catch (err) {
      return withCors(
        new Response(
          JSON.stringify({ error: "Error interno", detail: String(err) }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        )
      );
    }
  },
};
