import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { getObjectValueByPath, getStringValueByPath, getValueByPath } from '../lib/object-path.js';

/**
 * Lets a test pass a path its declared type doesn't allow
 *
 * @param {unknown} path
 * @returns {string[]}
 */
const asPath = (path) => /** @type {string[]} */ (path);

const referenceObject = () => ({
  foo: {
    bar: 123,
    xyz: { bcd: 'test' },
  },
  abc: true,
  cde: 'yay',
  def: '',
  // eslint-disable-next-line unicorn/no-null
  efg: null,
});

describe('object path helpers', () => {
  describe('getObjectValueByPath()', () => {
    it('should get object value by key path', () => {
      const result = getObjectValueByPath(referenceObject(), 'foo.xyz');

      assert.deepStrictEqual(result, { bcd: 'test' });
    });

    it('should get object value by array path', () => {
      const result = getObjectValueByPath(referenceObject(), ['foo', 'xyz']);

      assert.deepStrictEqual(result, { bcd: 'test' });
    });

    it('should return false when value is not an object', () => {
      const result = getObjectValueByPath(referenceObject(), 'foo.bar');

      assert.strictEqual(result, false);
    });

    it('should return undefined when value path does not exist', () => {
      const result = getObjectValueByPath(referenceObject(), 'foo.nonexisting');

      assert.strictEqual(result, undefined);
    });

    it('should return false when sent in object is not an object', () => {
      const result = getObjectValueByPath(true, 'foo.nonexisting');

      assert.strictEqual(result, false);
    });

    it('should return undefined when empty path', () => {
      const result = getObjectValueByPath(referenceObject(), '');

      assert.strictEqual(result, undefined);
    });

    it('should throw on prototype pollution', () => {
      for (const key of ['__proto__', 'constructor', 'prototype']) {
        assert.throws(() => {
          getObjectValueByPath(referenceObject(), `foo.${key}`);
        }, (err) => err instanceof Error && err.message.includes(`Do not include "${key}" in your path`));
        assert.throws(() => {
          getObjectValueByPath(referenceObject(), key);
        }, (err) => err instanceof Error && err.message.includes(`Do not include "${key}" in your path`));
        assert.throws(() => {
          getObjectValueByPath(referenceObject(), `foo.${key}`, true);
        }, (err) => err instanceof Error && err.message.includes(`Do not include "${key}" in your path`));
      }
    });

    it('should return new object at path if value does not exist', () => {
      const obj = referenceObject();

      const result = getObjectValueByPath(obj, 'foo.added');
      assert.strictEqual(result, undefined);

      assert.deepStrictEqual(obj, referenceObject());

      const result2 = getObjectValueByPath(obj, 'foo.added', true);
      assert.deepStrictEqual(result2, {});
      assert.deepStrictEqual(obj, {
        ...referenceObject(),
        foo: {
          ...referenceObject().foo,
          added: {},
        },
      });
    });
  });

  describe('getStringValueByPath()', () => {
    it('should get string value by key path', () => {
      const result = getStringValueByPath(referenceObject(), 'foo.xyz.bcd');

      assert.strictEqual(result, 'test');
    });

    it('should get string value by array path', () => {
      const result = getStringValueByPath(referenceObject(), ['foo', 'xyz', 'bcd']);

      assert.strictEqual(result, 'test');
    });

    it('should get string value by single segment path', () => {
      const result = getStringValueByPath(referenceObject(), 'cde');

      assert.strictEqual(result, 'yay');
    });

    it('should return empty string', () => {
      const result = getStringValueByPath(referenceObject(), 'def');

      assert.strictEqual(result, '');
    });

    it('should return false when value is not a string', () => {
      const result = getStringValueByPath(referenceObject(), 'foo.bar');

      assert.strictEqual(result, false);
    });

    it('should return false when value is an object', () => {
      const result = getStringValueByPath(referenceObject(), 'foo.xyz');

      assert.strictEqual(result, false);
    });

    it('should return false when path is not an object all the way', () => {
      const result = getStringValueByPath(referenceObject(), 'foo.bar.xyz');

      assert.strictEqual(result, false);
    });

    it('should return undefined when value path does not exist', () => {
      const result = getStringValueByPath(referenceObject(), 'foo.nonexisting');

      assert.strictEqual(result, undefined);
    });

    it('should return undefined when empty path', () => {
      const result = getStringValueByPath(referenceObject(), '');

      assert.strictEqual(result, undefined);
    });

    it('should return false when sent in value is not an object', () => {
      const result = getStringValueByPath(true, 'foo.nonexisting');

      assert.strictEqual(result, false);
    });

    it('should throw on prototype pollution', () => {
      for (const key of ['__proto__', 'constructor', 'prototype']) {
        assert.throws(() => {
          getStringValueByPath(referenceObject(), `foo.${key}`);
        }, (err) => err instanceof Error && err.message.includes(`Do not include "${key}" in your path`));
        assert.throws(() => {
          getStringValueByPath(referenceObject(), key);
        }, (err) => err instanceof Error && err.message.includes(`Do not include "${key}" in your path`));
      }
    });
  });

  describe('getValueByPath()', () => {
    it('should get value by key path', () => {
      const result = getValueByPath(referenceObject(), 'foo.bar');

      assert.deepStrictEqual(result, { value: 123 });
    });

    it('should get value by array path', () => {
      const result = getValueByPath(referenceObject(), ['foo', 'bar']);

      assert.deepStrictEqual(result, { value: 123 });
    });

    it('should resolve empty strings', () => {
      const result = getValueByPath(referenceObject(), 'def');

      assert.deepStrictEqual(result, { value: '' });
    });

    it('should resolve null', () => {
      const result = getValueByPath(referenceObject(), 'efg');

      // eslint-disable-next-line unicorn/no-null
      assert.deepStrictEqual(result, { value: null });
    });
  });

  describe('path validation', () => {
    it('should throw on a forbidden key even when an earlier part of the path is missing', () => {
      for (const key of ['__proto__', 'constructor', 'prototype']) {
        const isPathError = (/** @type {unknown} */ err) => err instanceof Error && err.message.includes(`Do not include "${key}" in your path`);

        assert.throws(() => getObjectValueByPath(referenceObject(), `missing.${key}`), isPathError);
        assert.throws(() => getObjectValueByPath(referenceObject(), ['missing', key, 'deeper']), isPathError);
        assert.throws(() => getValueByPath(referenceObject(), `missing.${key}.deeper`), isPathError);
        assert.throws(() => getStringValueByPath(referenceObject(), `missing.${key}.deeper`), isPathError);
      }
    });

    it('should not modify a path array passed in', () => {
      const path = ['foo', 'bar'];
      assert.deepStrictEqual(getValueByPath(referenceObject(), path), { value: 123 });
      getObjectValueByPath(referenceObject(), path);
      assert.deepStrictEqual(path, ['foo', 'bar']);
    });

    it('should throw before creating any missing objects', () => {
      const obj = {};
      assert.throws(() => getObjectValueByPath(obj, 'a.b.__proto__.c', true), /Do not include "__proto__" in your path/);
      assert.deepStrictEqual(obj, {});
    });

    it('should throw on a forbidden key even when the value is not an object', () => {
      assert.throws(() => getObjectValueByPath({ foo: 1 }, 'foo.prototype'), /Do not include "prototype" in your path/);
    });
  });

  describe('path segment types', () => {
    it('should accept finite numbers as segments, including a last segment of 0', () => {
      assert.deepStrictEqual(getValueByPath({ items: ['a', 'b'] }, asPath(['items', 1])), { value: 'b' });
      assert.deepStrictEqual(getValueByPath({ items: ['a', 'b'] }, asPath(['items', 0])), { value: 'a' });
    });

    it('should reject segments that are neither strings nor finite numbers', () => {
      /** @type {unknown[]} */
      const segments = [
        ['__proto__'],
        new String('__proto__'), // eslint-disable-line unicorn/new-for-builtins, no-new-wrappers
        { toString: () => '__proto__' },
        { [Symbol.toPrimitive]: () => '__proto__' },
        undefined,
        Symbol('x'),
        true,
        Number.NaN,
      ];

      for (const segment of segments) {
        try {
          assert.throws(() => getObjectValueByPath({}, asPath([segment, 'pathSegmentTest']), true), TypeError);
          assert.throws(() => getObjectValueByPath({}, asPath([segment])), TypeError);
          assert.throws(() => getValueByPath({}, asPath([segment, 'toString'])), TypeError);
          assert.throws(() => getStringValueByPath({}, asPath([segment, 'toString'])), TypeError);
          assert.strictEqual(Object.hasOwn(Object.prototype, 'pathSegmentTest'), false);
        } finally {
          // @ts-expect-error -- cleanup in case the check regresses
          delete Object.prototype.pathSegmentTest;
        }
      }
    });

    it('should reject a path that is neither a string nor an array', () => {
      const path = /** @type {string} */ (/** @type {unknown} */ ({ split: () => [['__proto__'], 'pathSegmentTest'] }));
      try {
        assert.throws(() => getObjectValueByPath({}, path, true), TypeError);
        assert.strictEqual(Object.hasOwn(Object.prototype, 'pathSegmentTest'), false);
      } finally {
        // @ts-expect-error -- cleanup in case the check regresses
        delete Object.prototype.pathSegmentTest;
      }
    });
  });

  describe('lookups that behave as before', () => {
    // eslint-disable-next-line unicorn/consistent-function-scoping
    const nested = () => ({
      // eslint-disable-next-line unicorn/no-null
      a: { b: { c: 'deep', z: 0, nul: null }, arr: ['x', 'y', { q: 'r' }] },
      top: 'str',
    });

    it('should read through objects, arrays, getters, null prototypes and inherited properties', () => {
      class WithShared {
        constructor () { this.own = { v: 1 }; }
      }
      // Set on the prototype on purpose
      WithShared.prototype.shared = { s: 2 };

      const nullProto = Object.assign(Object.create(null), { a: Object.assign(Object.create(null), { b: 'np' }) });

      assert.deepStrictEqual(getValueByPath(nested(), 'a.arr.2.q'), { value: 'r' });
      assert.deepStrictEqual(getValueByPath(nested(), ['a', 'arr', '2', 'q']), { value: 'r' });
      assert.deepStrictEqual(getValueByPath(nested(), 'a.b.z'), { value: 0 });
      // eslint-disable-next-line unicorn/no-null
      assert.deepStrictEqual(getValueByPath(nested(), 'a.b.nul'), { value: null });
      assert.deepStrictEqual(getValueByPath(nullProto, 'a.b'), { value: 'np' });
      assert.deepStrictEqual(getValueByPath({ get g () { return { h: 'got' }; } }, 'g.h'), { value: 'got' });
      assert.deepStrictEqual(getValueByPath(new WithShared(), 'own.v'), { value: 1 });
      assert.deepStrictEqual(getValueByPath(new WithShared(), 'shared.s'), { value: 2 });
      assert.deepStrictEqual(getValueByPath(new Map([['a', 1]]), 'size'), { value: 1 });
    });

    it('should return undefined or false for missing paths and non-objects along the way', () => {
      assert.strictEqual(getValueByPath(nested(), ''), undefined);
      assert.strictEqual(getValueByPath(nested(), 'a..b'), undefined);
      assert.strictEqual(getValueByPath(nested(), 'top.length'), false);
      assert.strictEqual(getObjectValueByPath(nested(), 'top'), false);
      assert.strictEqual(getStringValueByPath(nested(), 'a.b.z'), false);
      assert.strictEqual(getValueByPath(Object.assign(() => {}, { a: { b: 1 } }), 'a.b'), false);
    });

    it('should read string values from nested input objects', () => {
      const input = { data: { name: 'n1', count: 42 } };

      assert.strictEqual(getStringValueByPath(input, ['data', 'name']), 'n1');
      assert.strictEqual(getStringValueByPath(input, ['data', 'count']), false);
      assert.strictEqual(getStringValueByPath({}, ['data', 'name']), undefined);
      // eslint-disable-next-line unicorn/no-null
      assert.strictEqual(getStringValueByPath({ data: null }, ['data', 'name']), false);
      assert.strictEqual(getStringValueByPath({ data: 'raw' }, ['data', 'name']), false);
      assert.strictEqual(getStringValueByPath({ data: { name: ['a'] } }, ['data', 'name']), false);
    });

    it('should create missing objects, but not replace existing values', () => {
      const obj = { a: { b: 'x' } };
      assert.deepStrictEqual(getObjectValueByPath(obj, 'a.c.d', true), {});
      assert.deepStrictEqual(obj, { a: { b: 'x', c: { d: {} } } });

      assert.strictEqual(getObjectValueByPath(obj, 'a.b.e', true), false);
      assert.deepStrictEqual(obj, { a: { b: 'x', c: { d: {} } } });
    });

    it('should throw when a missing object would have to be created in a frozen one', () => {
      const frozen = Object.freeze({ a: Object.freeze({ b: 'f' }) });
      assert.throws(() => getObjectValueByPath(frozen, 'a.c', true), TypeError);
      assert.deepStrictEqual(frozen, { a: { b: 'f' } });
    });
  });
});
