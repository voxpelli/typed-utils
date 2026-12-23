import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { filterWithCallback, isArrayOfType, isStringArray } from '../lib/array.js';
import { assertObjectWithKey, TypeHelpersAssertionError } from '../lib/assert.js';
import { isObject, isObjectWithKey } from '../lib/is.js';
import { hasOwn, typedObjectKeys } from '../lib/object.js';

// What the guards accept, as tables. Each row is one value, or one object and
// key, and the expected answer.

class Instance {
  own = 1;
  get inherited () { return 2; }
}

const sym = Symbol('own');

/**
 * @param {unknown} value
 * @returns {value is string}
 */
const isString = (value) => typeof value === 'string';

describe('guards', () => {
  describe('isObject()', () => {
    /** @type {Array<[name: string, value: unknown, expected: boolean]>} */
    const VALUES = [
      ['plain object', {}, true],
      ['null prototype', Object.create(null), true],
      ['class instance', new Instance(), true],
      ['Map', new Map(), true],
      ['array', [], false],
      // eslint-disable-next-line unicorn/no-null
      ['null', null, false],
      ['undefined', undefined, false],
      ['string', 'a', false],
      ['number', 1, false],
      ['function', () => {}, false],
    ];

    for (const [name, value, expected] of VALUES) {
      it(`${name} -> ${expected}`, () => {
        assert.strictEqual(isObject(value), expected);
      });
    }
  });

  describe('isObjectWithKey() and assertObjectWithKey()', () => {
    // Both look the key up with `in`, so inherited keys count
    /** @type {Array<[name: string, obj: unknown, key: PropertyKey, expected: boolean]>} */
    const KEYS = [
      ['own key', { a: 1 }, 'a', true],
      ['own key, undefined value', { a: undefined }, 'a', true],
      ['own symbol key', { [sym]: 1 }, sym, true],
      ['inherited key', new Instance(), 'inherited', true],
      ['Object.prototype key', {}, 'toString', true],
      ['array index', ['x'], 0, true],
      ['missing key', { a: 1 }, 'b', false],
      ['null prototype, missing key', Object.create(null), 'toString', false],
      // eslint-disable-next-line unicorn/no-null
      ['null', null, 'a', false],
      ['string', 'abc', 'length', false],
    ];

    for (const [name, obj, key, expected] of KEYS) {
      it(`${name} -> ${expected}`, () => {
        assert.strictEqual(isObjectWithKey(obj, key), expected);
        if (expected) {
          assert.doesNotThrow(() => assertObjectWithKey(obj, key));
        } else {
          assert.throws(() => assertObjectWithKey(obj, key), TypeHelpersAssertionError);
        }
      });
    }
  });

  describe('hasOwn()', () => {
    // Unlike the above, only own keys count
    /** @type {Array<[name: string, obj: object, key: unknown, expected: boolean]>} */
    const KEYS = [
      ['own key', { a: 1 }, 'a', true],
      ['own key, undefined value', { a: undefined }, 'a', true],
      ['own symbol key', { [sym]: 1 }, sym, true],
      ['own class field', new Instance(), 'own', true],
      ['array index as a number', ['x'], 0, true],
      ['inherited key', new Instance(), 'inherited', false],
      ['Object.prototype key', {}, 'toString', false],
      ['missing key', { a: 1 }, 'b', false],
      ['key that is not a property key', { a: 1 }, { toString: () => 'a' }, false],
      ['undefined key', { undefined: 1 }, undefined, false],
    ];

    for (const [name, obj, key, expected] of KEYS) {
      it(`${name} -> ${expected}`, () => {
        assert.strictEqual(hasOwn(obj, key), expected);
      });
    }
  });

  describe('isArrayOfType() with a string check, and isStringArray()', () => {
    /** @type {Array<[name: string, value: unknown, expected: boolean]>} */
    const VALUES = [
      ['empty array', [], true],
      ['every item matches', ['a', 'b'], true],
      ['one item does not match', ['a', 1], false],
      ['no item matches', [1, 2], false],
      ['not an array', 'ab', false],
      ['array-like', { '0': 'a', length: 1 }, false],
    ];

    for (const [name, value, expected] of VALUES) {
      it(`${name} -> ${expected}`, () => {
        assert.strictEqual(isArrayOfType(value, isString), expected);
        assert.strictEqual(isStringArray(value), expected);
      });
    }
  });

  it('filterWithCallback() keeps the matching items, in order', () => {
    assert.deepStrictEqual(filterWithCallback(['a', 1, 'b', undefined, 'c'], isString), ['a', 'b', 'c']);
  });

  it('typedObjectKeys() returns the own enumerable string keys, like Object.keys()', () => {
    const obj = Object.defineProperty(new Instance(), 'hidden', { enumerable: false, value: 1 });
    Object.assign(obj, { [sym]: 1, b: 2 });
    assert.deepStrictEqual(typedObjectKeys(obj), ['own', 'b']);
  });
});
