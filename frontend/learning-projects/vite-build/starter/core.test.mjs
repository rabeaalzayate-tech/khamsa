import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "mode": "production",
  "base": "/catalog/"
}), {
  "mode": "production",
  "base": "/catalog/",
  "command": "npm run build"
}));
test('reject invalid input', () => assert.throws(() => solve({
  "mode": "unknown",
  "base": "/"
})));
