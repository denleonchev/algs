import assert from 'node:assert';
import { test } from 'node:test';
import { isPrime } from './isPrime.ts';

test('is a number prime', () => {
  assert.equal(isPrime(0), false);
  assert.equal(isPrime(1), false);
  assert.equal(isPrime(3), true);
  assert.equal(isPrime(4), false);
  assert.equal(isPrime(5), true);
  assert.equal(isPrime(6), false);
})
