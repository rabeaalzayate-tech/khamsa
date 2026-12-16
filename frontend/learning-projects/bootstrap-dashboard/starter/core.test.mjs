import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "sales": "1200",
  "orders": "12"
}), {
  "sales": 1200,
  "orders": 12,
  "average": 100
}));
test('reject invalid input', () => assert.throws(() => solve({
  "sales": "-1",
  "orders": "3"
})));
