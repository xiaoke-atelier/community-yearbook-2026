import { codeOk } from "../../lib/auth.mjs";
export default async (req) => {
  let code = "";
  try { code = (await req.json()).code; } catch {}
  return codeOk(code) ? Response.json({ ok: true }) : Response.json({ ok: false }, { status: 401 });
};
export const config = {
  path: "/api/verify",
  method: ["POST"],
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 10 },
};
