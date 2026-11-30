const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const output = ts.transpileModule(fs.readFileSync(path.join(__dirname, '../app/utils/cookieConsent.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const consent = {};
new Function('exports', output)(consent);
let saved = null;
global.localStorage = { getItem: () => saved, setItem: (_, value) => { saved = value; } };

test('only valid unexpired explicit consent enables analytics', () => {
  for (const value of [null, 'broken', '{}', JSON.stringify({ version: 1, analytics: 'true', savedAt: Date.now() }), JSON.stringify({ version: 1, analytics: true, savedAt: 1 }), JSON.stringify({ version: 1, analytics: true, savedAt: Date.now() + 60000 })]) {
    saved = value;
    assert.equal(consent.readConsent(), null);
  }
  consent.persistConsent(false);
  assert.equal(consent.readConsent().analytics, false);
  consent.persistConsent(true);
  assert.equal(consent.readConsent().analytics, true);
});
test('revoking consent disables GA and expires only analytics cookies', () => {
  global.window = { location: { hostname: 'www.insul.test' } };
  const deleted = [];
  global.document = {
    get cookie() { return '_ga=123; _ga_ABC=456; theme=dark; insul-locale=pt'; },
    set cookie(value) { deleted.push(value); },
  };
  consent.applyAnalyticsChoice('G-ABC', true);
  assert.equal(window['ga-disable-G-ABC'], false);
  assert.equal(deleted.length, 0);
  consent.applyAnalyticsChoice('G-ABC', false);
  assert.equal(window['ga-disable-G-ABC'], true);
  assert.ok(deleted.some(value => value.includes('Domain=insul.test')));
  assert.ok(deleted.every(value => value.startsWith('_ga=') || value.startsWith('_ga_ABC=')));
});
test('unavailable storage does not silently grant permission', () => {
  global.localStorage = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  assert.equal(consent.readConsent(), null);
  assert.doesNotThrow(() => consent.persistConsent(false));
});
