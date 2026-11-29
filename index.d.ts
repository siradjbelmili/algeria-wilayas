export type Lang = 'fr' | 'ar' | 'en';

export interface Wilaya {
  /** Official two-digit code, "01" to "69". */
  code: string;
  fr: string;
  ar: string;
  en: string;
  /** Reform that created the wilaya: "2019" (codes 49–58), "2026" (codes 59–69), or null. */
  reform: '2019' | '2026' | null;
}

export declare const wilayas: readonly Wilaya[];
export declare function normalizeCode(code: number | string): string | null;
export declare function getWilaya(code: number | string): Wilaya | undefined;
export declare function getName(code: number | string, lang?: Lang): string | undefined;
export declare function normalizeText(text: string): string;
export declare function searchWilayas(query: string, options?: { limit?: number }): Wilaya[];
export declare function getByReform(reform: '2019' | '2026'): Wilaya[];
