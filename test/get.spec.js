import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { getValueOfKeyWithType } from '../lib/get.js';

describe('getValueOfKeyWithType()', () => {
  it('should return the value when the key has the given type', () => {
    assert.strictEqual(getValueOfKeyWithType({ foo: 'bar' }, 'foo', 'string'), 'bar');
  });

  it('should return undefined when the key is missing or has another type', () => {
    assert.strictEqual(getValueOfKeyWithType({ foo: 'bar' }, 'baz', 'string'), undefined);
    assert.strictEqual(getValueOfKeyWithType({ foo: 1 }, 'foo', 'string'), undefined);
  });

  it('should support symbol keys', () => {
    const sym = Symbol('test');

    assert.strictEqual(getValueOfKeyWithType({ [sym]: 'bar' }, sym, 'string'), 'bar');
  });
});
