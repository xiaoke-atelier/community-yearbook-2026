import { getStore } from "@netlify/blobs";
import { SLUGS, PHOTO_KEYS } from "../../lib/slugs.mjs";

export default async () => {
  const members = getStore({ name: "members", consistency: "strong" });
  const photos = getStore({ name: "photos", consistency: "strong" });
  const attend = Object.fromEntries(SLUGS.map((s) => [s, []]));
  const { blobs } = await members.list();
  const rows = await Promise.all(blobs.map((b) => members.get(b.key, { type: "json" }).catch(() => null)));
  for (const r of rows) {
    if (!r || !Array.isArray(r.events)) continue;
    for (const s of r.events) if (attend[s]) attend[s].push(String(r.name || "").slice(0, 20));
  }
  const pics = {};
  const { blobs: pb } = await photos.list();
  for (const b of pb) if (PHOTO_KEYS.includes(b.key)) pics[b.key] = b.etag.replace(/\W/g, "").slice(0, 24);
  return Response.json({ attend, photos: pics, members: rows.filter(Boolean).length }, { headers: { "cache-control": "no-store" } });
};
export const config = { path: "/api/state", method: ["GET"] };
