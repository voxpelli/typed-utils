import { describe, expect, it } from 'tstyche';

import { getObjectValueByPath, getStringValueByPath, getValueByPath } from '../lib/object-path.js';

declare const obj: unknown;
declare const flag: boolean;

describe('getObjectValueByPath', () => {
  it('can return undefined unless createIfMissing is true', () => {
    expect(getObjectValueByPath(obj, 'a.b')).type.toBe<Record<string, unknown> | undefined | false>();
    expect(getObjectValueByPath(obj, ['a', 'b'], false)).type.toBe<Record<string, unknown> | undefined | false>();
    expect(getObjectValueByPath(obj, 'a.b', flag)).type.toBe<Record<string, unknown> | undefined | false>();
  });

  it('never returns undefined when createIfMissing is true', () => {
    expect(getObjectValueByPath(obj, 'a.b', true)).type.toBe<Record<string, unknown> | false>();
  });

  it('only accepts a string or an array of strings as the path', () => {
    expect(getObjectValueByPath).type.not.toBeCallableWith(obj, 1);
    expect(getObjectValueByPath).type.not.toBeCallableWith(obj, [1]);
    expect(getObjectValueByPath).type.not.toBeCallableWith(obj, 'a', 'yes');
  });
});

describe('getValueByPath', () => {
  it('wraps the value, or returns undefined or false', () => {
    expect(getValueByPath(obj, 'a.b')).type.toBe<{ value: unknown } | undefined | false>();
    expect(getValueByPath).type.not.toBeCallableWith(obj, [1]);
  });
});

describe('getStringValueByPath', () => {
  it('returns a string, or undefined or false', () => {
    expect(getStringValueByPath(obj, ['a', 'b'])).type.toBe<string | undefined | false>();
    expect(getStringValueByPath).type.not.toBeCallableWith(obj, 1);
  });
});
