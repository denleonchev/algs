import assert from 'node:assert';
import { fibRec } from './fibRec.ts';
import { test } from 'node:test';

test('Fibonacci sequence', () => {
  assert.equal(fibRec(0), 0);
  assert.equal(fibRec(1), 1);
  assert.equal(fibRec(2), 1);
  assert.equal(fibRec(3), 2);
  assert.equal(fibRec(6), 8);
})
