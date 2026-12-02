/* eslint-disable jsdoc/check-tag-names */

/**
 * @template T
 * @extends {Set<T>}
 */
export class FrozenSet extends Set {
  // Initialized only after super() returns, so the add() calls Set's
  // constructor makes for the initial values still go through. Being a
  // private field it also keeps FrozenSet nominal: a plain Set isn't
  // assignable to it.
  #frozen = true;

  /**
   * @deprecated
   * @override
   * @param {never} value
   * @returns {this}
   */
  add (value) {
    if (#frozen in this) throw new TypeError('Cannot modify frozen set');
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
