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

  it('should have a read-only frozen property', () => {
    const foo = new FrozenSet([1]);

    expect(foo.frozen).type.toBe<boolean>();
    // @ts-expect-error Cannot assign to 'frozen' because it is a read-only property
    foo.frozen = false;
  });

  it('should stay compatible with an identically declared FrozenSet from another copy of the package', () => {
    // Structural, like two installed versions of this package: no #private brand
    interface OtherFrozenSet<T> extends Set<T> {
      readonly frozen: boolean;
    }

    expect(new FrozenSet([1])).type.toBeAssignableTo<OtherFrozenSet<number>>();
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
