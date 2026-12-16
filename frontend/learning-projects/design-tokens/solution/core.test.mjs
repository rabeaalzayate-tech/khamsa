import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "theme": "dark",
  "spacing": "16"
}), {
  "theme": "dark",
  "background": "#172033",
  "foreground": "#ffffff",
  "spacing": 16
}));
test('reject invalid input', () => assert.throws(() => solve({
  "theme": "other",
  "spacing": "0"
})));
