import test from 'node:test';
import assert from 'node:assert/strict';
import { wilayas, getWilaya, getName, searchWilayas, getByReform, normalizeCode } from '../index.js';

test('contains all 69 wilayas with unique, consecutive codes', () => {
  assert.equal(wilayas.length, 69);
  wilayas.forEach((w, i) => assert.equal(w.code, String(i + 1).padStart(2, '0')));
});

test('every wilaya has a name in French, Arabic and English', () => {
  for (const w of wilayas) {
    for (const lang of ['fr', 'ar', 'en']) assert.ok(w[lang]?.trim(), `${w.code} missing ${lang}`);
    assert.match(w.ar, /[\u0600-\u06FF]/, `${w.code} Arabic name should use Arabic script`);
  }
});

test('reforms: 10 wilayas in 2019, 11 in 2026', () => {
  assert.deepEqual(getByReform('2019').map((w) => w.code), ['49', '50', '51', '52', '53', '54', '55', '56', '57', '58']);
  assert.equal(getByReform('2026').length, 11);
  assert.equal(getWilaya(59).fr, 'Aflou');
  assert.equal(getWilaya(69).fr, 'El Abiodh Sidi Cheikh');
});

test('getWilaya accepts numbers and strings', () => {
  assert.equal(getWilaya(16).fr, 'Alger');
  assert.equal(getWilaya('16').en, 'Algiers');
  assert.equal(getWilaya('016').code, '16');
  assert.equal(getWilaya(70), undefined);
  assert.equal(getWilaya('abc'), undefined);
  assert.equal(normalizeCode(0), null);
});

test('getName returns the requested language', () => {
  assert.equal(getName(25, 'fr'), 'Constantine');
  assert.equal(getName(25, 'ar'), 'قسنطينة');
  assert.throws(() => getName(25, 'de'), RangeError);
});

test('search ignores case, accents and dashes', () => {
  assert.equal(searchWilayas('ain defla')[0].code, '44');
  assert.equal(searchWilayas('AÏN-TÉMOUCHENT')[0].code, '46');
  assert.equal(searchWilayas('ghardaia')[0].code, '47');
});

test('search works in Arabic and by code', () => {
  assert.equal(searchWilayas('وهران')[0].code, '31');
  assert.deepEqual(searchWilayas('31').map((w) => w.fr), ['Oran']);
});

test('prefix matches rank before partial matches', () => {
  const results = searchWilayas('bo');
  assert.ok(results.length > 1);
  assert.ok(results[0].fr.toLowerCase().startsWith('bo') || results[0].en.toLowerCase().startsWith('bo'));
});

test('data is read-only', () => {
  assert.throws(() => { wilayas[0].fr = 'x'; }, TypeError);
});
