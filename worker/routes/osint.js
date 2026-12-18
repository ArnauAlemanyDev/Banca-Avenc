/**
 * routes/osint.js
 * GET /api/osint -> protegido.
 * Simulacion de correlaciones entre nombres de usuario del dataset
 * sintetico y los perfiles ficticios de seed-profiles.json. No consulta
 * ninguna base de datos externa ni filtraciones reales: todo el dataset
 * de perfiles esta embebido y es inventado por el equipo de la practica.
 */

import { listAllJSON } from "../lib/kv.js";
import { requireAuth } from "../lib/auth.js";

// Perfiles ficticios de laboratorio (mismo contenido que seed-profiles.json).
const PROFILES = [
  {
    id: "profile-001",
    displayName: "Marina Ros (perfil de laboratorio)",
    aliases: ["marina.ros", "mros_lab"],
  },
  {
    id: "profile-002",
    displayName: "Jordi Vila (perfil de laboratorio)",
    aliases: ["jordi.vila", "jvila_test"],
  },
  {
    id: "profile-003",
    displayName: "Paula Sanz (perfil de laboratorio)",
    aliases: ["paula.sanz", "psanz_lab"],
  },
];

function correlate(record) {
  const profile = PROFILES.find((p) => p.id === record.profileRef);
  if (!profile) return null;

  const usernameNormalized = record.username.replace(/^lab_/, "");
  const matchedAlias = profile.aliases.find(
    (alias) => alias === usernameNormalized
  );

  return {
    recordId: record.id,
    username: record.username,
    profile: profile.displayName,
    matchedAlias: matchedAlias || null,
    correlationStrength: matchedAlias ? "alta" : "baja",
  };
}

export async function handleOsint(request, env) {
  const authError = await requireAuth(request, env);
  if (authError) return authError;

  const records = await listAllJSON(env.CREDENTIALS_KV);
  const correlations = records.map(correlate).filter(Boolean);

  return new Response(JSON.stringify({ correlations }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
