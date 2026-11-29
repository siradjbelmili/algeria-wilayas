# 🇩🇿 algeria-wilayas

[![Tests](https://github.com/siradjbelmili/algeria-wilayas/actions/workflows/test.yml/badge.svg)](https://github.com/siradjbelmili/algeria-wilayas/actions/workflows/test.yml)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![Wilayas](https://img.shields.io/badge/wilayas-69-2563EB)
![License](https://img.shields.io/badge/license-MIT-blue)

All **69 Algerian wilayas** in **French, Arabic and English**, with accent-insensitive search — in one small, dependency-free JavaScript module.

Up to date with the **2026 territorial reform** (Law 26-06, 11 new wilayas, codes 59–69). Many datasets still stop at 48 or 58.

> I first built this list for the booking flow of my app [TempClean](https://github.com/siradjbelmili/cleanApp), then extracted it so other Algerian developers don't have to re-type it.

## Features

- ✅ All 69 wilayas with official codes `01`–`69`
- 🌍 Names in **French**, **Arabic** and **English**
- 🔎 Search that ignores case, accents, dashes and Arabic diacritics (`"ain defla"` → *Aïn Defla*, `"وهران"` → *Oran*)
- 🏷️ Tells you which wilayas came from the **2019** and **2026** reforms
- 🧊 Frozen, read-only data · TypeScript types included · 0 dependencies

## Usage

```js
import { wilayas, getWilaya, getName, searchWilayas, getByReform } from 'algeria-wilayas';

getWilaya(16);
// { code: '16', fr: 'Alger', ar: 'الجزائر', en: 'Algiers', reform: null }

getName('25', 'ar');        // 'قسنطينة'
searchWilayas('ghardaia');  // [{ code: '47', fr: 'Ghardaïa', ... }]
searchWilayas('31');        // [{ code: '31', fr: 'Oran', ... }]
getByReform('2026').length; // 11
wilayas.length;             // 69
```

Just need the data? Use the JSON file directly:

```js
import data from 'algeria-wilayas/data/wilayas.json' with { type: 'json' };
```

### Example: a wilaya dropdown

```js
const options = wilayas.map((w) => `<option value="${w.code}">${w.code} - ${w.fr}</option>`).join('');
```

## API

| Function | Returns |
|---|---|
| `wilayas` | Array of all 69 wilayas, in code order |
| `getWilaya(code)` | The wilaya for `16`, `"16"` or `"016"` — or `undefined` |
| `getName(code, lang?)` | Name in `"fr"` (default), `"ar"` or `"en"` |
| `searchWilayas(query, { limit })` | Matches by code or name; exact & prefix matches first |
| `getByReform("2019" \| "2026")` | Wilayas created by that reform |
| `normalizeText(text)` | The normalisation used by search |

## Data format

```json
{ "code": "59", "fr": "Aflou", "ar": "آفلو", "en": "Aflou", "reform": "2026" }
```

## Install

Not on npm yet — install straight from GitHub:

```bash
npm install github:siradjbelmili/algeria-wilayas
```

## Run the tests

```bash
npm test
```

## Sources

- Wilayas 01–58: Law 84-09 and Law 19-12 (2019 reform)
- Wilayas 59–69: Law 26-06 of 4 April 2026, *Journal Officiel* n° 25 — codes as listed on [Wikipedia: Provinces of Algeria](https://en.wikipedia.org/wiki/Provinces_of_Algeria)

Found a spelling you'd write differently? Open an issue or a pull request.

## License

MIT © [Siradj Belmili](https://siradjbelmili.github.io)
