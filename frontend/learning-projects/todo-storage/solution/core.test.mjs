import test from 'node:test';
import assert from 'node:assert/strict';
import { solve } from './core.mjs';
test('valid case 1', () => assert.deepEqual(solve({
  "tasks": "[\"أول\"]",
  "action": "add",
  "value": "ثان"
}), [
  "أول",
  "ثان"
]));
test('valid case 2', () => assert.deepEqual(solve({
  "tasks": "[\"أول\"]",
  "action": "remove",
  "value": "0"
}), []));
test('reject invalid input', () => assert.throws(() => solve({
  "tasks": "bad",
  "action": "add",
  "value": "x"
})));
