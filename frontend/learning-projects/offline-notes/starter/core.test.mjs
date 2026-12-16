import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "note": "مراجعة"
}), {
  "note": "مراجعة",
  "length": 6
}));
test('reject invalid input', () => assert.throws(() => solve({
  "note": ""
})));
