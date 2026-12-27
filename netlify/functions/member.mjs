import { getStore } from "@netlify/blobs";
import { SLUGS } from "../../lib/slugs.mjs";

const ID = /^[a-z0-9-]{16,64}$/;
const clean = (s) => String(s || "").replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 20);

export default async (req) => {
  const store = getStore({ name: "members", consistency: "strong" });
  if (req.method === "GET") {
    const id = new URL(req.url).searchParams.get("id") || "";
    if (!ID.test(id)) return Response.json({ error: "bad id" }, { status: 400 });
    const r = await store.get(id, { type: "json" });
    return Response.json(r || { name: "", events: [] }, { headers: { "cache-control": "no-store" } });
  }
  let body;
  try { body = await req.json(); } catch { return Response.json({ error: "bad json" }, { status: 400 }); }
  const id = String(body.id || "");
  if (!ID.test(id)) return Response.json({ error: "bad id" }, { status: 400 });
  const name = clean(body.name);
  const events = [...new Set((Array.isArray(body.events) ? body.events : []).filter((s) => SLUGS.includes(s)))];
  if (!name) { await store.delete(id); return Response.json({ ok: true, removed: true }); }
  await store.setJSON(id, { name, events, at: Date.now() });
  return Response.json({ ok: true, name, events });
};
export const config = {
  path: "/api/member",
  method: ["GET", "POST"],
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 40 },
};
