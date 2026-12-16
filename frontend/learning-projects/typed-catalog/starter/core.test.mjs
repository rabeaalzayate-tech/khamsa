import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './src/catalog.ts';
test('valid case 1', () => assert.deepEqual(solve({
  "name": "دفتر",
  "price": "120"
}), {
  "name": "دفتر",
  "price": 120,
  "currency": "EGP"
}));
test('reject invalid input', () => assert.throws(() => solve({
  "name": "",
  "price": "-1"
})));
test('reject empty price', () => assert.throws(() => solve({name:'Desk', price:''})));
