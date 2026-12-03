/**
 * @param {string[]|string} path
 * @returns {string[]}
 */
function parsePath (path) {
  /** @type {unknown[]} */
  let segments;

  if (Array.isArray(path)) {
    segments = [...path];
  } else if (typeof path === 'string') {
    segments = path.split('.');
  } else {
    throw new TypeError(`Expected path to be a string or an array, but got: ${typeof path}`);
  }

  /** @type {string[]} */
  const keys = [];

  for (const segment of segments) {
    // Anything else would be converted to a string only when used as a key,
    // after the check below
    if (typeof segment !== 'string' && !(typeof segment === 'number' && Number.isFinite(segment))) {
      throw new TypeError(`Expected each path segment to be a string or a finite number, but got: ${typeof segment}`);
    }

    const key = String(segment);

    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      throw new Error(`Do not include "${key}" in your path`);
    }

    keys.push(key);
  }

  return keys;
}

/**
 * @overload
 * @param {unknown} obj
 * @param {string[]|string} path
 * @param {false} [createIfMissing]
 * @returns {Record<string, unknown>|undefined|false}
 */
/**
 * @overload
 * @param {unknown} obj
 * @param {string[]|string} path
 * @param {true} createIfMissing
 * @returns {Record<string, unknown>|false}
 */
/**
 * @overload
 * @param {unknown} obj
 * @param {string[]|string} path
 * @param {boolean} [createIfMissing]
 * @returns {Record<string, unknown>|undefined|false}
 */
/**
 * @param {unknown} obj
 * @param {string[]|string} path
 * @param {boolean} [createIfMissing]
 * @returns {Record<string, unknown>|undefined|false}
 */
export function getObjectValueByPath (obj, path, createIfMissing) {
  if (!obj || typeof obj !== 'object') {
    return false;
  }

  const pathKeys = parsePath(path);

  let currentValue = /** @type {Record<string, unknown>} */ (obj);

  for (const key of pathKeys) {
    const nextValue = currentValue[key];

    if (nextValue === undefined) {
      if (!createIfMissing) {
        return;
      }
      /** @type {Record<string, unknown>} */
      const newValue = {};
      currentValue[key] = newValue;
      currentValue = newValue;
    } else if (nextValue && typeof nextValue === 'object') {
      currentValue = /** @type {Record<string, unknown>} */ (nextValue);
    } else {
      return false;
    }
  }

  return currentValue;
}

/**
 * @param {unknown} obj
 * @param {string[]|string} path
 * @returns {{ value: unknown; }|undefined|false}
 */
export function getValueByPath (obj, path) {
  if (!obj || typeof obj !== 'object') {
    return false;
  }

  const pathKeys = parsePath(path);
  const finalKey = pathKeys.pop();

  if (!finalKey) {
    return;
  }

  const objectValue = pathKeys.length
    ? getObjectValueByPath(obj, pathKeys)
    : /** @type {Record<string, unknown>} */ (obj);

  if (!objectValue) {
    return objectValue;
  }

  const value = objectValue[finalKey];

  return value === undefined
    ? undefined
    : { value };
}

/**
 * @param {unknown} obj
 * @param {string[]|string} path
 * @returns {string|undefined|false}
 */
export function getStringValueByPath (obj, path) {
  const result = getValueByPath(obj, path);

  if (typeof result !== 'object') {
    return result;
  }

  return typeof result.value === 'string'
    ? result.value
    : false;
}
