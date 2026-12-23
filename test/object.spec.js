import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { omit, pick } from '../lib/object.js';

const referenceObject = Object.freeze({
  abc: 123,
  def: 456,
  xyz: 789,
});

describe('object helpers', () => {
  describe('omit()', () => {
    it('should omit specified keys', () => {
      const result = omit(referenceObject, ['abc', 'xyz']);

      assert.deepStrictEqual(result, { def: 456 });
    });

    it('should return a new object', () => {
      const result = omit(referenceObject, []);

      assert.deepStrictEqual(result, referenceObject);
      assert.notStrictEqual(result, referenceObject);
    });
  });

  describe('pick()', () => {
    it('should pick specified keys', () => {
      const result = pick(referenceObject, ['abc', 'xyz']);

      assert.deepStrictEqual(result, { abc: 123, xyz: 789 });
    });

    it('should return a new object', () => {
      const result = pick(referenceObject, ['abc', 'def', 'xyz']);

      assert.deepStrictEqual(result, referenceObject);
      assert.notStrictEqual(result, referenceObject);
    });

    it('should copy keys found with `in`, inherited ones included, and skip missing ones', () => {
      class WithGetter {
        own = 1;
        get inherited () { return 2; }
      }
      const result = pick(new WithGetter(), ['own', 'inherited', /** @type {'own'} */ ('missing')]);

      assert.deepStrictEqual(Object.entries(result), [['own', 1], ['inherited', 2]]);
    });

    it('should copy an own __proto__ key like any other key, as omit() does', () => {
      const input = /** @type {{ a: number, __proto__: { injected: boolean } }} */ (JSON.parse('{"a":1,"__proto__":{"injected":true}}'));
      const result = pick(input, ['a', '__proto__']);

      assert.strictEqual(Object.getPrototypeOf(result), Object.prototype);
      assert.deepStrictEqual(Object.keys(result), ['a', '__proto__']);
      assert.deepStrictEqual(result, omit(input, []));
      assert.deepStrictEqual(Object.getOwnPropertyDescriptor(result, '__proto__'), Object.getOwnPropertyDescriptor(input, '__proto__'));
      // An inherited __proto__ is not copied
      assert.deepStrictEqual(Object.keys(pick({ a: 1 }, ['a', /** @type {'a'} */ ('__proto__')])), ['a']);
    });
  });
});
