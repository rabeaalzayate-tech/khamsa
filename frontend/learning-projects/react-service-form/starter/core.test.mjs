import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "name": "أحمد",
  "quantity": "2"
}), {
  "name": "أحمد",
  "quantity": 2,
  "status": "طلب صالح"
}));
test('reject invalid input', () => assert.throws(() => solve({
  "name": "أحمد",
  "quantity": "0"
})));
