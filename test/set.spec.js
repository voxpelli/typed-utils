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

    it('should support the read-only Set API', () => {
      const result = new FrozenSet(['a', 'b']);
      assert.strictEqual(result.size, 2);
      assert.strictEqual(result.has('a'), true);
      assert.strictEqual(result.has('z'), false);
      assert.deepStrictEqual([...result.values()], ['a', 'b']);
      assert.deepStrictEqual([...result.keys()], ['a', 'b']);
      assert.deepStrictEqual([...result.entries()], [['a', 'a'], ['b', 'b']]);
      /** @type {string[]} */
      const seen = [];
      // eslint-disable-next-line unicorn/no-array-for-each
      result.forEach(value => { seen.push(value); });
      assert.deepStrictEqual(seen, ['a', 'b']);
      assert.deepStrictEqual([...result], ['a', 'b']);
    });

    it('should behave like a Set to other code', () => {
      const result = new FrozenSet(['a']);
      assert.ok(result instanceof Set);
      assert.strictEqual(Object.prototype.toString.call(result), '[object Set]');
      assert.strictEqual(JSON.stringify(result), '{}');
      const copy = new Set(result);
      copy.add('b');
      assert.deepStrictEqual([...copy], ['a', 'b']);
      assert.deepStrictEqual([...result], ['a']);
      const cloned = structuredClone(result);
      assert.ok(cloned instanceof Set);
      assert.deepStrictEqual([...cloned], ['a']);
    });

    it('should stay frozen when frozen is redefined', () => {
      const result = new FrozenSet(['a']);
      Object.defineProperty(result, 'frozen', { value: false });
      // @ts-expect-error
      assert.throws(() => result.add('b'), { name: 'TypeError', message: 'Cannot modify frozen set' });
    });

    it('should stay frozen in subclasses', () => {
      /** @augments {FrozenSet<string>} */
      class First extends FrozenSet {
        first () { return [...this][0]; }
      }
      assert.strictEqual(new First(['q', 'r']).first(), 'q');

      /** @augments {FrozenSet<string>} */
      class AddsLater extends FrozenSet {
        constructor () {
          super(['a']);
          // @ts-expect-error
          this.add('b');
        }
      }
      assert.throws(() => new AddsLater(), { name: 'TypeError', message: 'Cannot modify frozen set' });
    });
  });
});
