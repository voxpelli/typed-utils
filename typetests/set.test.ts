import { describe, expect, it } from 'tstyche';

import { FrozenSet } from '../lib/set.js';

describe('FrozenSet', () => {
  it('should construct FrozenSet from array', () => {
    const value = [123, 456] as const;
    const foo = new FrozenSet(value);

    expect(foo).type.toBe<FrozenSet<123 | 456>>();
  });

  it('should construct FrozenSet from any iterable', () => {
    expect(new FrozenSet(new Set([1, 2]))).type.toBe<FrozenSet<number>>();
    expect(new FrozenSet(new Map([['a', 1]]).keys())).type.toBe<FrozenSet<string>>();
  });

  it('should construct an empty FrozenSet without arguments', () => {
    expect(new FrozenSet<string>()).type.toBe<FrozenSet<string>>();
  });

  it('should not accept a plain Set where a FrozenSet is expected', () => {
    expect(new Set([1])).type.not.toBeAssignableTo<FrozenSet<number>>();
  });

  it('should not expose a public frozen property', () => {
    const foo = new FrozenSet([1]);

    expect(foo).type.not.toHaveProperty('frozen');
  });

  it('should be convertible to Set', () => {
    const value = [123, 456] as const;
    const foo = new FrozenSet(value);
    const bar = new Set(foo);

    expect(bar).type.toBe<Set<123 | 456>>();
  });

  it('should be spreadable to array', () => {
    const value = [123, 456] as const;
    const foo = new FrozenSet(value);
    const abc = [...foo];

    expect(abc).type.toBe<Array<123 | 456>>();
  });
});
