import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "user": "octocat"
}), {
  "login": "octocat",
  "url": "https://github.com/octocat"
}));
test('reject invalid input', () => assert.throws(() => solve({
  "user": "../secret"
})));
