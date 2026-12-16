import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "path": "/api/example"
}), {
  "path": "/api/example",
  "method": "GET",
  "note": "افتح Network لمراجعة الحالة والتوقيت"
}));
test('reject invalid input', () => assert.throws(() => solve({
  "path": "https://example.com"
})));
