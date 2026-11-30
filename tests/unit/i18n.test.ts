/**
 * Regression tests for the i18n MutationObserver crash.
 *
 * The observer re-translates every text node it writes. A cyclic dictionary
 * (e.g. Facile -> Easy while Easy -> Facile also exists) made a string flip
 * back and forth forever, locking the main thread and crashing the tab when the
 * difficulty modal opened. Translation must therefore be stable: translating a
 * value twice must settle, never oscillate.
 */
import { describe, it, expect } from 'vitest';
import { translateForLang } from '../../src/i18n';

const LANGS = ['fr', 'en'] as const;

// The strings that previously formed translation cycles / triggered the crash.
const STRINGS = [
  'Facile',
  'Moyen',
  'Difficile',
  'Maître',
  'Easy',
  'Medium',
  'Hard',
  'Master',
  'Prêt',
  'Ready',
  'Fermer',
  'Close',
  'Choisir la difficulté',
  'Classement ~800',
  'Nouvelle partie',
  'Jouer',
];

describe('i18n translation', () => {
  for (const lang of LANGS) {
    it(`settles (never oscillates) in ${lang}`, () => {
      for (const original of STRINGS) {
        let value = original;
        // Apply the same translation repeatedly, as the observer would if it
        // kept re-firing. It must reach a fixed point in a few steps.
        const seen: string[] = [value];
        for (let i = 0; i < 10; i++) {
          const next = translateForLang(value, lang);
          if (next === null) break;
          value = next;
          seen.push(value);
        }
        // No cycle: the value must converge, not return to a previous one.
        const last = seen[seen.length - 1];
        expect(seen.filter((v) => v === last).length).toBeLessThanOrEqual(2);
        expect(new Set(seen).size).toBe(seen.length);
      }
    });
  }

  it('has no direct two-way cycles in the dictionary', () => {
    // Translating a value then translating its result must not return to the
    // start (that is the exact condition that froze the tab).
    for (const lang of LANGS) {
      for (const original of STRINGS) {
        const once = translateForLang(original, lang);
        if (once === null) continue;
        const twice = translateForLang(once, lang);
        expect(twice).not.toBe(original);
      }
    }
  });

  it('translates difficulty names in English', () => {
    expect(translateForLang('Facile', 'en')).toBe('Easy');
    expect(translateForLang('Difficile', 'en')).toBe('Hard');
    // Already English: stays put.
    expect(translateForLang('Easy', 'en')).toBeNull();
  });

  it('translates difficulty names in French', () => {
    expect(translateForLang('Easy', 'fr')).toBe('Facile');
    // Already French: stays put.
    expect(translateForLang('Facile', 'fr')).toBeNull();
  });
});
