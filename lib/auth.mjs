import { createHash, timingSafeEqual } from "node:crypto";

// 大使通關碼不寫進程式碼。請在 Netlify 的環境變數設定 AMB_CODE_SHA256，
// 值為通關碼的 SHA-256（十六進位）。產生方式見 README。
const HEX = (globalThis.Netlify?.env?.get("AMB_CODE_SHA256") ?? process.env.AMB_CODE_SHA256 ?? "").trim();
const WANT = /^[0-9a-f]{64}$/i.test(HEX) ? Buffer.from(HEX, "hex") : null;

export function codeOk(given) {
  if (!WANT) return false; // 沒設定環境變數時，一律不放行
  if (typeof given !== "string" || !given.trim()) return false;
  const got = createHash("sha256").update(given.trim()).digest();
  return timingSafeEqual(got, WANT);
}
