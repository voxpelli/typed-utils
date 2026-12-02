import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { FrozenSet } from '../lib/set.js';

describe('set helpers', () => {
  describe('FrozenSet', () => {
    it('should work', () => {
      /** @type {FrozenSet<string>} */
      let result;

      assert.doesNotThrow(() => {
        result = new FrozenSet(['abc', '123']);
      });

      assert.throws(() => {
        // @ts-ignore
        result.add('xyz');
      });

      assert.throws(() => {
        // @ts-ignore
        result.delete('abc');
      });

      assert.throws(() => {
        // @ts-ignore
        result.clear();
      });
    });

    it('should construct from any iterable, or nothing', () => {
      assert.deepStrictEqual([...new FrozenSet(new Set([1, 2, 3]))], [1, 2, 3]);
      assert.deepStrictEqual([...new FrozenSet(new Map([['a', 1]]).keys())], ['a']);
      assert.strictEqual(new FrozenSet().size, 0);
    });

    it('should throw a TypeError on every mutation method', () => {
      const result = new FrozenSet(['abc']);
      // @ts-expect-error
      assert.throws(() => result.add('xyz'), { name: 'TypeError', message: 'Cannot modify frozen set' });
      // @ts-expect-error
      assert.throws(() => result.delete('abc'), { name: 'TypeError', message: 'Cannot modify frozen set' });
      assert.throws(() => result.clear(), { name: 'TypeError', message: 'Cannot modify frozen set' });
      assert.deepStrictEqual([...result], ['abc']);
    });

    it('should have a read-only frozen property', () => {
      const result = new FrozenSet(['abc']);
      assert.strictEqual(result.frozen, true);
      assert.deepStrictEqual(Object.keys(result), []);
      // @ts-expect-error
      assert.throws(() => { result.frozen = false; }, TypeError);
      assert.strictEqual(result.frozen, true);
      // @ts-expect-error
      assert.throws(() => result.add('xyz'), { name: 'TypeError', message: 'Cannot modify frozen set' });
    });
  });
});
