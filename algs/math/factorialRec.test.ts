import assert from 'node:assert';
import { factorialRec } from './factorialRec.ts';
import { test } from 'node:test';

test('factorial function', () => {
  assert.equal(factorialRec(0), 1);
  assert.equal(factorialRec(5), 120);
});
