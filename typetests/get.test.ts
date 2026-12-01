import { describe, expect, it } from 'tstyche';

import { getValueOfKeyWithType } from '../lib/get.js';

describe('getValueOfKeyWithType', () => {
  it('should type the value of a string key', () => {
    expect(getValueOfKeyWithType({ foo: 'bar' }, 'foo', 'string')).type.toBe<string | undefined>();
  });

  it('should type the value of a symbol key', () => {
    const sym: unique symbol = Symbol('test');

    expect(getValueOfKeyWithType({ [sym]: 'bar' }, sym, 'string')).type.toBe<string | undefined>();
  });

  it('should reject keys that are not property keys', () => {
    expect(getValueOfKeyWithType({ foo: 'bar' }, true, 'string')).type.toRaiseError();
    expect(getValueOfKeyWithType({ foo: 'bar' }, {}, 'string')).type.toRaiseError();
  });

  it('should reject invalid type selectors', () => {
    expect(getValueOfKeyWithType({ foo: 'bar' }, 'foo', 'invalid')).type.toRaiseError();
  });
});
