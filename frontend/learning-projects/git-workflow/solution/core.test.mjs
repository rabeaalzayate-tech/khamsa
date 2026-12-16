import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "branch": "feature/catalog",
  "message": "Add title"
}), {
  "branch": "feature/catalog",
  "commit": "Add title",
  "next": "افتح طلب دمج وراجع التغيير"
}));
test('reject invalid input', () => assert.throws(() => solve({
  "branch": "main",
  "message": ""
})));
