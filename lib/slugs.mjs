import { E } from "../events.js";
// 每場活動的代號就是 Luma 網址最後一段（events.js 每列的第 9 欄）。
export const SLUGS = E.map((e) => e[8]);
export const PHOTO_KEYS = ["_hero", ...SLUGS];
