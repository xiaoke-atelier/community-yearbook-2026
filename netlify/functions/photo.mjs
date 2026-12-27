import { getStore } from "@netlify/blobs";
import { PHOTO_KEYS } from "../../lib/slugs.mjs";
import { codeOk } from "../../lib/auth.mjs";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

export default async (req, context) => {
  const key = context.params.key;
  if (!PHOTO_KEYS.includes(key)) return new Response("Not found", { status: 404 });
  const store = getStore({ name: "photos", consistency: "strong" });
  if (req.method === "GET") {
    const e = await store.getWithMetadata(key, { type: "arrayBuffer" });
    if (!e) return new Response("Not found", { status: 404 });
    return new Response(e.data, { headers: { "content-type": e.metadata?.type || "image/jpeg", "cache-control": "public, max-age=300" } });
  }
  if (!codeOk(req.headers.get("x-ambassador-code"))) return Response.json({ error: "通行碼不對" }, { status: 401 });
  if (req.method === "DELETE") { await store.delete(key); return Response.json({ ok: true }); }
  const type = (req.headers.get("content-type") || "").split(";")[0];
  if (!TYPES.includes(type)) return Response.json({ error: "只收 JPEG、PNG 或 WebP" }, { status: 415 });
  const buf = await req.arrayBuffer();
  if (buf.byteLength > 4 * 1024 * 1024) return Response.json({ error: "照片太大" }, { status: 413 });
  await store.set(key, buf, { metadata: { type, at: Date.now() } });
  return Response.json({ ok: true });
};
export const config = {
  path: "/api/photo/:key",
  method: ["GET", "POST", "DELETE"],
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 120 },
};
