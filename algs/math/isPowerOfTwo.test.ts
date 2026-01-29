import assert from 'node:assert';
import { test } from 'node:test';
import { isPowerOfTwo } from './isPowerOfTwo.ts';

test('is a number prime', () => {
  assert.equal(isPowerOfTwo(0), false);
  assert.equal(isPowerOfTwo(1), true);
  assert.equal(isPowerOfTwo(2), true);
  assert.equal(isPowerOfTwo(3), false);
  assert.equal(isPowerOfTwo(4), true);
  assert.equal(isPowerOfTwo(5), false);
})
