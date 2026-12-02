/* eslint-disable jsdoc/check-tag-names */

/** @type {WeakSet<object>} */
const frozenSets = new WeakSet();

/**
 * @template T
 * @extends {Set<T>}
 */
export class FrozenSet extends Set {
  /**
   * @param {Iterable<T> | null} [values]
   */
  constructor (values) {
    // Set's constructor adds the initial values through this.add(), so only
    // freeze once it has returned
    super(values);
    frozenSets.add(this);
  }

  /**
   * Always `true` once constructed. Read-only, and part of the type so that a
   * plain `Set` isn't accepted where a `FrozenSet` is expected. (Unlike a
   * `#private` field, it keeps FrozenSet types from different versions of
   * this package compatible with each other.)
   *
   * @returns {boolean}
   */
  get frozen () {
    return frozenSets.has(this);
  }

  /**
   * @deprecated
   * @override
   * @param {never} value
   * @returns {this}
   */
  add (value) {
    if (frozenSets.has(this)) throw new TypeError('Cannot modify frozen set');
    return super.add(value);
  }

  // eslint-disable-next-line jsdoc/require-returns-check
  /**
   * @deprecated
   * @override
   * @param {never} _value
   * @returns {boolean}
   */
  delete (_value) {
    throw new TypeError('Cannot modify frozen set');
  }

  /**
   * @deprecated
   * @override
   */
  clear () {
    throw new TypeError('Cannot modify frozen set');
  }
}
