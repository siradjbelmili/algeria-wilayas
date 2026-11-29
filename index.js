import { readFileSync } from 'node:fs';

/** @type {import('./index').Wilaya[]} */
export const wilayas = Object.freeze(
  JSON.parse(readFileSync(new URL('./data/wilayas.json', import.meta.url), 'utf8')).map(Object.freeze),
);

const byCode = new Map(wilayas.map((w) => [w.code, w]));

/** Pads 1 → "01", accepts numbers or strings. */
export function normalizeCode(code) {
  const n = Number(code);
  if (!Number.isInteger(n) || n < 1) return null;
  return String(n).padStart(2, '0');
}

/** Returns the wilaya for a code (e.g. 16, "16" or "016"), or undefined. */
export function getWilaya(code) {
  const key = normalizeCode(code);
  return key ? byCode.get(key) : undefined;
}

/** Returns the wilaya name in "fr", "ar" or "en" (default "fr"). */
export function getName(code, lang = 'fr') {
  const wilaya = getWilaya(code);
  if (!wilaya) return undefined;
  if (!['fr', 'ar', 'en'].includes(lang)) throw new RangeError(`Unsupported language: ${lang}`);
  return wilaya[lang];
}

/** Lower-cases, strips accents, Arabic diacritics and punctuation so "aïn-defla" matches "Ain Defla". */
export function normalizeText(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .toLowerCase()
    .replace(/['’`-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Searches by code or by name in any language.
 * Exact and prefix matches come first, then matches anywhere in the name.
 */
export function searchWilayas(query, { limit = 10 } = {}) {
  const q = normalizeText(query);
  if (!q) return [];

  const exact = getWilaya(q);
  if (/^\d+$/.test(q)) return exact ? [exact] : [];

  const scored = [];
  for (const w of wilayas) {
    const names = [w.fr, w.ar, w.en].map(normalizeText);
    let score = 0;
    if (names.some((n) => n === q)) score = 3;
    else if (names.some((n) => n.startsWith(q))) score = 2;
    else if (names.some((n) => n.includes(q))) score = 1;
    if (score) scored.push({ w, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.w.code.localeCompare(b.w.code))
    .slice(0, limit)
    .map(({ w }) => w);
}

/** Wilayas created by a given reform: "2019" (49–58) or "2026" (59–69). */
export function getByReform(reform) {
  return wilayas.filter((w) => w.reform === reform);
}
