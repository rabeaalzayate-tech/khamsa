import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "max": "45"
}), [
  {
    "name": "دفتر",
    "price": 45
  },
  {
    "name": "قلم",
    "price": 20
  }
]));
test('reject invalid input', () => assert.throws(() => solve({
  "max": "-1"
})));
