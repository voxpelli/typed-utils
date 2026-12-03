import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { getObjectValueByPath, getStringValueByPath, getValueByPath } from '../lib/object-path.js';

const doc = () => ({
  // eslint-disable-next-line unicorn/no-null
  a: { b: { s: 'deep', n: 0, e: '', nul: null, '': 'hidden' }, arr: ['x', { q: 'r' }] },
  '': { s: 'mid' },
  top: 'str',
  fn: Object.assign(() => {}, { b: 'on a function' }),
});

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

  // What the helpers guarantee, as tables. Return values: `{ value }` = found,
  // `undefined` = missing, `false` = something on the way isn't an object.
  describe('contract', () => {
    /** @type {Array<[path: string | Array<string|number>, getValue: unknown, getString: unknown]>} */
    /* eslint-disable @stylistic/no-multi-spaces -- aligned as a table */
    const LOOKUPS = [
      // path            getValueByPath()   getStringValueByPath()
      ['a.b.s',          { value: 'deep' }, 'deep'],
      [['a', 'b', 's'],  { value: 'deep' }, 'deep'],
      ['a.b.n',          { value: 0 },      false],      // falsy values are found
      ['a.b.e',          { value: '' },     ''],
      // eslint-disable-next-line unicorn/no-null
      ['a.b.nul',        { value: null },   false],
      ['a.arr.1.q',      { value: 'r' },    'r'],        // arrays are traversed
      [['a', 'arr', 0],  { value: 'x' },    'x'],        // finite numbers are segments, 0 included
      [['a', 'arr', 1, 'q'], { value: 'r' }, 'r'],
      ['a.b.missing',    undefined,         undefined],
      ['missing.deeper', undefined,         undefined],
      ['a..b',           undefined,         undefined],
      ['.s',             { value: 'mid' },  'mid'],      // an empty segment is a key...
      ['a.b.',           undefined,         undefined],  // ...except last, where it's never looked up
      ['',               undefined,         undefined],
      ['top.length',     false,             false],      // primitives aren't traversed
      ['fn.b',           false,             false],      // nor are functions
    ];
    /* eslint-enable @stylistic/no-multi-spaces */

    for (const [path, value, string] of LOOKUPS) {
      it(`${JSON.stringify(path)} -> ${JSON.stringify(value)}`, () => {
        const pathArg = /** @type {string[]} */ (path);
        assert.deepStrictEqual(getValueByPath(doc(), pathArg), value);
        assert.deepStrictEqual(getStringValueByPath(doc(), pathArg), string);
      });
    }

    it('returns false for a non-object root, whatever the path', () => {
      // eslint-disable-next-line unicorn/no-null
      for (const root of ['abc', 0, true, null, undefined, () => {}]) {
        for (const path of ['length', 'a.b']) {
          assert.strictEqual(getValueByPath(root, path), false);
          assert.strictEqual(getObjectValueByPath(root, path), false);
        }
      }
    });

    /** Forbidden keys, wherever they are in the path */
    const FORBIDDEN = ['__proto__', 'constructor', 'prototype'].flatMap(key => [key, `a.${key}`, `missing.${key}.x`, ['a', key]]);
    /** Segments that are neither strings nor finite numbers */
    // eslint-disable-next-line unicorn/new-for-builtins, no-new-wrappers
    const BAD_SEGMENTS = [[['a']], [new String('a')], [{ toString: () => 'a' }], [undefined], [Symbol('a')], [true], [Number.NaN], [Infinity]];

    it('throws before reading or creating anything, from every helper', () => {
      const helpers = [
        getValueByPath,
        getStringValueByPath,
        (/** @type {unknown} */ obj, /** @type {string[]} */ path) => getObjectValueByPath(obj, path, true),
      ];
      for (const [paths, expected] of /** @type {const} */ ([
        [FORBIDDEN, { name: 'Error', message: /^Do not include "(__proto__|constructor|prototype)" in your path$/ }],
        [BAD_SEGMENTS, { name: 'TypeError', message: /^Expected each path segment to be a string or a finite number, but got: / }],
      ])) {
        for (const path of paths) {
          const obj = {};
          for (const fn of helpers) assert.throws(() => fn(obj, /** @type {string[]} */ (path)), expected);
          assert.deepStrictEqual(obj, {});
        }
      }
      assert.throws(() => getValueByPath({}, /** @type {string} */ (/** @type {unknown} */ (5))), { name: 'TypeError', message: /^Expected path to be a string or an array/ });
    });

    it('throws for a segment that turns into a forbidden key, without changing Object.prototype', () => {
      try {
        assert.throws(() => getObjectValueByPath({}, /** @type {string[]} */ (/** @type {unknown} */ ([['__proto__'], 'pathTestKey'])), true), TypeError);
        assert.strictEqual(Object.hasOwn(Object.prototype, 'pathTestKey'), false);
      } finally {
        // @ts-expect-error -- cleanup in case the check regresses
        delete Object.prototype.pathTestKey;
      }
    });

    it('creates missing objects only when asked, never replacing values', () => {
      const obj = { a: { b: 'x' } };
      assert.strictEqual(getObjectValueByPath(obj, 'a.c.d'), undefined);
      assert.deepStrictEqual(obj, { a: { b: 'x' } });
      assert.deepStrictEqual(getObjectValueByPath(obj, 'a.c.d', true), {});
      assert.strictEqual(getObjectValueByPath(obj, 'a.b.e', true), false);
      assert.deepStrictEqual(getObjectValueByPath(obj, /** @type {string[]} */ (/** @type {unknown} */ (['a', 'c', 1])), true), {});
      assert.deepStrictEqual(getObjectValueByPath(obj, 'a.c.', true), {}); // here an empty last segment is a key
      assert.deepStrictEqual(obj, { a: { b: 'x', c: { d: {}, '1': {}, '': {} } } });
    });

    it('throws when a missing object would have to be created in a frozen one', () => {
      const frozen = Object.freeze({ a: Object.freeze({ b: 'f' }) });
      assert.throws(() => getObjectValueByPath(frozen, 'a.c', true), TypeError);
      assert.deepStrictEqual(frozen, { a: { b: 'f' } });
    });
  });
});
