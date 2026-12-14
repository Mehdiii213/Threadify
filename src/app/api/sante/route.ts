import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

// Adresse de « santé » : fait une petite écriture dans la base de données.
// Visitée chaque jour par une tâche GitHub (.github/workflows/reveil-base.yml)
// pour que Supabase (offre gratuite) ne mette pas la base en pause après
// 7 jours sans activité. Un simple `SELECT 1` ne suffisait pas : la base de
// production a été mise en pause le 2026-12-03 malgré les visites quotidiennes.
// On met donc à jour une ligne « battement de cœur » dans la table rate_limit
// (clé réservée, sans lien avec les limites de connexion de Better Auth).
// Ne renvoie aucune donnée.
const HEARTBEAT_KEY = "threadify:battement-de-coeur";

export async function GET() {
  await connection(); // toujours exécutée à la demande (jamais figée au build)
  try {
    const now = BigInt(Date.now());
    await prisma.rateLimit.upsert({
      where: { key: HEARTBEAT_KEY },
      create: { id: HEARTBEAT_KEY, key: HEARTBEAT_KEY, count: 1, lastRequest: now },
      update: { count: { increment: 1 }, lastRequest: now },
    });
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[sante] Base de données injoignable :", error);
    return Response.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
