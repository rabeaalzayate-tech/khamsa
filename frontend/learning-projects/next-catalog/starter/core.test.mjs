import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "slug": "desk"
}), {
  "slug": "desk",
  "title": "مكتب",
  "canonical": "/products/desk"
}));
test('reject invalid input', () => assert.throws(() => solve({
  "slug": "missing"
})));
