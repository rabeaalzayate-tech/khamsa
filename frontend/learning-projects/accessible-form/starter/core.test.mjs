import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "name": "أحمد",
  "email": "a@example.com"
}), {
  "name": "أحمد",
  "email": "a@example.com",
  "status": "تم التحقق"
}));
test('reject invalid input', () => assert.throws(() => solve({
  "name": "",
  "email": "bad"
})));
