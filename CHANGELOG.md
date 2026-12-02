# Changelog

## [6.0.0](https://github.com/voxpelli/typed-utils/compare/v5.0.0...v6.0.0) (2026-12-02)


### ⚠ BREAKING CHANGES

* minimum Node.js version raised to 22.22.2; Node 20 is no longer supported. `engines.typescript` remains `>=5.9` but `tstyche` now requires v7.2.2+.

### 🌟 Features

* accept symbol and number keys in key-based guards ([#109](https://github.com/voxpelli/typed-utils/issues/109)) ([9e7e361](https://github.com/voxpelli/typed-utils/commit/9e7e361d34902618d85bcc4a46fb96e9fb98b1c7)), closes [#108](https://github.com/voxpelli/typed-utils/issues/108)


### 📚 Documentation

* keep README.md in sync with engines version ([112258f](https://github.com/voxpelli/typed-utils/commit/112258f69b727f7eb1c74874bfbc1d2f6319fe74))
* note PropertyKey keys in derived types and arrays in isObjectWithKey ([#115](https://github.com/voxpelli/typed-utils/issues/115)) ([090dc8a](https://github.com/voxpelli/typed-utils/commit/090dc8a0af43174534aafc8e0e51f92e32628f55))


### 🧹 Chores

* add AGENTS.md with notes on checking changes against dependents ([#116](https://github.com/voxpelli/typed-utils/issues/116)) ([6c599ce](https://github.com/voxpelli/typed-utils/commit/6c599cee43c93a8b1c026bac51929a6112793a0f))
* drop Node 20, migrate tests to node:test ([#104](https://github.com/voxpelli/typed-utils/issues/104)) ([0a66bd8](https://github.com/voxpelli/typed-utils/commit/0a66bd8a5bcbf36fcffa28cf83c95b62bff93096))

## [5.0.0](https://github.com/voxpelli/typed-utils/compare/v4.3.0...v5.0.0) (2026-06-05)


### ⚠ BREAKING CHANGES

* require node >=20.19.0 / TS >=5.9

### 🌟 Features

* add `isArrayOfLiteralType` + `isObjectValueType`  ([#95](https://github.com/voxpelli/typed-utils/issues/95)) ([504ffb6](https://github.com/voxpelli/typed-utils/commit/504ffb6a9dcaad7eab09729f86c0fca5773c8643))


### 🧹 Chores

* **deps:** update dependency knip to ^6.14.1 ([#96](https://github.com/voxpelli/typed-utils/issues/96)) ([1b95a74](https://github.com/voxpelli/typed-utils/commit/1b95a74a3ea8aac6d1352f8580b28e19c330e8b2))
* **deps:** update dependency knip to ^6.15.0 ([#99](https://github.com/voxpelli/typed-utils/issues/99)) ([c56f600](https://github.com/voxpelli/typed-utils/commit/c56f6007313e3337b54d3c2f1bc4e86b81ac4617))
* **deps:** update linting ([c365951](https://github.com/voxpelli/typed-utils/commit/c3659518901ce100c3f959ec88f356fdb3e1bef7))
* require node &gt;=20.19.0 / TS &gt;=5.9 ([d8533bc](https://github.com/voxpelli/typed-utils/commit/d8533bc00028c37c305411366ba6db5bcc3b3159))

## [4.3.0](https://github.com/voxpelli/typed-utils/compare/v4.2.0...v4.3.0) (2026-04-23)


### 🌟 Features

* add `getValueOfKeyWithType()` ([#92](https://github.com/voxpelli/typed-utils/issues/92)) ([dd872bb](https://github.com/voxpelli/typed-utils/commit/dd872bb8c1d1d012b73a217e706a3d0b00ad7dc3))
* add CLAUDE.md and UPSTREAM markdown files to .gitignore ([da22867](https://github.com/voxpelli/typed-utils/commit/da22867316c614d5617398287896017e0b13f4a2))

## [4.2.0](https://github.com/voxpelli/typed-utils/compare/v4.1.0...v4.2.0) (2026-03-19)


### 🌟 Features

* allow array of types in `*KeyWithType` ([#89](https://github.com/voxpelli/typed-utils/issues/89)) ([df4a1bf](https://github.com/voxpelli/typed-utils/commit/df4a1bfe9eece9201c9892b5c2a56b2a76524c1f))

## [4.1.0](https://github.com/voxpelli/typed-utils/compare/v4.0.0...v4.1.0) (2026-03-12)


### 🌟 Features

* add `assertKeyWithValue` / `isKeyWithValue` ([ac794ed](https://github.com/voxpelli/typed-utils/commit/ac794ed770edb60d9b332f63c0c171d2c391a74b))


### 📚 Documentation

* add eslint-plugin-jsdoc note to assertTypeIsNever migration ([6663e2a](https://github.com/voxpelli/typed-utils/commit/6663e2a8dadc715511acd089c5dbc066ff5ea649))
* update `typesafeIsArray` description ([2ccc8a2](https://github.com/voxpelli/typed-utils/commit/2ccc8a222edc5940064c28078e7b664abeb8258c))


### 🧹 Chores

* **deps:** update dev dependencies ([90eaa85](https://github.com/voxpelli/typed-utils/commit/90eaa855496de750f3db891c678381c1e74c63af))

## [4.0.0](https://github.com/voxpelli/typed-utils/compare/v3.2.1...v4.0.0) (2026-03-01)


### ⚠ BREAKING CHANGES

* `assertTypeIsNever()` now has return type `never` instead of `void`. Existing code continues to work; the only observable change is that return statements after it become unnecessary.
* `isType(x, 'object')` and `assertType(x, 'object')` now narrow to `object` instead of `Record<string, unknown>`. Use `isObject(x)` or `assertObject(x)` if you need indexed property access after narrowing.

### 🌟 Features

* widen LiteralTypes['function'] to accept arguments ([5c2bf8b](https://github.com/voxpelli/typed-utils/commit/5c2bf8b72b647fde72c122fc1bbf7278869e86a4)), closes [#83](https://github.com/voxpelli/typed-utils/issues/83)


### 🩹 Fixes

* change LiteralTypes['object'] back to `object` for exhaustiveness ([74ef1b8](https://github.com/voxpelli/typed-utils/commit/74ef1b81f82a82bb5ca840cc7237383b7a27497b)), closes [#81](https://github.com/voxpelli/typed-utils/issues/81)
* make assertTypeIsNever return `never` for terminal behavior ([dc6e69c](https://github.com/voxpelli/typed-utils/commit/dc6e69cf0eb50b400e17e11fca9deb792d3701cf)), closes [#82](https://github.com/voxpelli/typed-utils/issues/82)


### 🧹 Chores

* add .claude to .gitignore ([78f2c59](https://github.com/voxpelli/typed-utils/commit/78f2c59c1644bb8be2d1b122eeafaffdeca2f611))

## [3.2.1](https://github.com/voxpelli/typed-utils/compare/v3.2.0...v3.2.1) (2026-02-28)


### 🩹 Fixes

* remove TypeScript peer dependency ([#79](https://github.com/voxpelli/typed-utils/issues/79)) ([a62d99c](https://github.com/voxpelli/typed-utils/commit/a62d99ce57a8c4c2fa86baf7189c269dc313d303))

## [3.2.0](https://github.com/voxpelli/typed-utils/compare/v3.1.0...v3.2.0) (2026-02-26)


### 🌟 Features

* add `noopTypeIsNever` ([#73](https://github.com/voxpelli/typed-utils/issues/73)) ([78cd5d2](https://github.com/voxpelli/typed-utils/commit/78cd5d20103f5ef5334d22c820cd1b95373e2a4a))


### 🧹 Chores

* **deps:** update dependency @voxpelli/tstyche-reporters to ^1.1.0 ([#75](https://github.com/voxpelli/typed-utils/issues/75)) ([998af4a](https://github.com/voxpelli/typed-utils/commit/998af4ac25e56d83636ff2f1b6fe5b652d80b3da))
* **deps:** update dependency c8 to v11 ([#76](https://github.com/voxpelli/typed-utils/issues/76)) ([0eba325](https://github.com/voxpelli/typed-utils/commit/0eba325b4fef527c1220b9e872472248ce497932))
* **deps:** update linting dependencies ([#74](https://github.com/voxpelli/typed-utils/issues/74)) ([491c0e6](https://github.com/voxpelli/typed-utils/commit/491c0e6feca8681a2a624d9b37defcb5f50b466b))

## [3.1.0](https://github.com/voxpelli/typed-utils/compare/v3.0.0...v3.1.0) (2026-02-20)


### 🌟 Features

* support arrays of types in many type checks ([#72](https://github.com/voxpelli/typed-utils/issues/72)) ([6418a2e](https://github.com/voxpelli/typed-utils/commit/6418a2e09911bcfe72360b33d24e3bbf7037fe21))


### 📚 Documentation

* add DeepWiki badge to README ([145a25c](https://github.com/voxpelli/typed-utils/commit/145a25c3ab9fdd10ddcb84954e0a15e2737a2275))


### 🧹 Chores

* update TSTyche to v6.2.0 ([#68](https://github.com/voxpelli/typed-utils/issues/68)) ([0698ed2](https://github.com/voxpelli/typed-utils/commit/0698ed2798af16a2d7d144d157fb8caf5f078189))

## [3.0.0](https://github.com/voxpelli/typed-utils/compare/v2.6.0...v3.0.0) (2026-01-29)


### ⚠ BREAKING CHANGES

* refactorings, bug fixes and new utils ([#65](https://github.com/voxpelli/typed-utils/issues/65))

### 🌟 Features

* refactorings, bug fixes and new utils ([#65](https://github.com/voxpelli/typed-utils/issues/65)) ([435c525](https://github.com/voxpelli/typed-utils/commit/435c525ffd5f2cc0c8132a39d8d0066fd8c3267a))


### 🧹 Chores

* add context7.json with URL and public key ([a059866](https://github.com/voxpelli/typed-utils/commit/a0598663edad8681b6493832083c5732f235f61a))
* **deps:** update dependency mocha to ^11.7.5 ([#45](https://github.com/voxpelli/typed-utils/issues/45)) ([534c5c5](https://github.com/voxpelli/typed-utils/commit/534c5c5f51e10a166ac3eceda7207fb929988d1b))
* **deps:** update dependency typescript to ~5.9.3 ([#46](https://github.com/voxpelli/typed-utils/issues/46)) ([7595ad3](https://github.com/voxpelli/typed-utils/commit/7595ad3fbe39db5f8dd79d01e98cf670a8861450))
* **deps:** update linting dependencies ([#44](https://github.com/voxpelli/typed-utils/issues/44)) ([c8e35fe](https://github.com/voxpelli/typed-utils/commit/c8e35fe2a68c2ae7303180b13bf8b29ce61679cb))

## [2.6.0](https://github.com/voxpelli/typed-utils/compare/v2.5.0...v2.6.0) (2026-01-20)


### 🌟 Features

* add new type assertions ([16b5152](https://github.com/voxpelli/typed-utils/commit/16b5152a25e01c2285898d644889b915fc28da86))


### 📚 Documentation

* update Copilot instructions ([05c0a92](https://github.com/voxpelli/typed-utils/commit/05c0a920e2887d1d6b778e573f4d3987e0e864bf))


### 🧹 Chores

* **assert:** added test asserts ([c1b7da0](https://github.com/voxpelli/typed-utils/commit/c1b7da06aacfb5143fa86e1e18a234ad4263860a))
* improve compaitiblity with tsgo ([c51dd14](https://github.com/voxpelli/typed-utils/commit/c51dd14658568a85bf108b79e9b6ca07bd4813e3))

## [2.5.0](https://github.com/voxpelli/typed-utils/compare/v2.4.4...v2.5.0) (2025-09-29)


### 🌟 Features

* add `hasOwn`, `hasOwnAll`, `isPropertyKey` ([#58](https://github.com/voxpelli/typed-utils/issues/58)) ([f9cfccc](https://github.com/voxpelli/typed-utils/commit/f9cfccc8c4a544eb97db20e057657cf3efb40f59))

## [2.4.4](https://github.com/voxpelli/typed-utils/compare/v2.4.3...v2.4.4) (2025-09-29)


### 🩹 Fixes

* **types:** improve types for `typedObjectKeys*` ([#56](https://github.com/voxpelli/typed-utils/issues/56)) ([dcd7dca](https://github.com/voxpelli/typed-utils/commit/dcd7dca2c5e10b6d38e0b50a3fa2ee994619ffdd))

## [2.4.3](https://github.com/voxpelli/typed-utils/compare/v2.4.2...v2.4.3) (2025-09-29)


### 🩹 Fixes

* clarify types of `guardedArrayIncludes()` ([#54](https://github.com/voxpelli/typed-utils/issues/54)) ([c67f74b](https://github.com/voxpelli/typed-utils/commit/c67f74b6276458aeb3cc60e63bf5b48d8a6f810f))

## [2.4.2](https://github.com/voxpelli/typed-utils/compare/v2.4.1...v2.4.2) (2025-09-26)


### 🩹 Fixes

* guardedArrayIncludes, use `.has()` if a Set ([#52](https://github.com/voxpelli/typed-utils/issues/52)) ([f631f01](https://github.com/voxpelli/typed-utils/commit/f631f016c6e5b3e2ae023e2558fd58f6a8d20fa0))

## [2.4.1](https://github.com/voxpelli/typed-utils/compare/v2.4.0...v2.4.1) (2025-09-26)


### 🩹 Fixes

* `FrozenSet` wasn't working as intended ([2929d35](https://github.com/voxpelli/typed-utils/commit/2929d358d952a3307369efed126cde7ce959c565))


### 🧹 Chores

* **deps:** update dev dependencies ([4d59dae](https://github.com/voxpelli/typed-utils/commit/4d59daeb713722b1a49cc567056ff4cb683e1045))
* fix linting warning ([f049aed](https://github.com/voxpelli/typed-utils/commit/f049aed7ce4d0e5bea41516cea568ef3b2812b94))

## [2.4.0](https://github.com/voxpelli/typed-utils/compare/v2.3.1...v2.4.0) (2025-09-26)


### 🌟 Features

* add `guardedArrayIncludes` ([101a0cf](https://github.com/voxpelli/typed-utils/commit/101a0cf52eec7493d0c8a250d5955b37b3defe27))


### 🧹 Chores

* initial copilot-instructions ([928e498](https://github.com/voxpelli/typed-utils/commit/928e4983cad0153d603a99b8015b2ae0111dda28))

## [2.3.1](https://github.com/voxpelli/typed-utils/compare/v2.3.0...v2.3.1) (2025-09-25)


### 🩹 Fixes

* the type of `FrozenSet` wasn't a generic ([aa702b1](https://github.com/voxpelli/typed-utils/commit/aa702b1fc4cb1f16325bb2cbc45738e4ba249a70))

## [2.3.0](https://github.com/voxpelli/typed-utils/compare/v2.2.2...v2.3.0) (2025-09-25)


### 🌟 Features

* add `FrozenSet` ([#47](https://github.com/voxpelli/typed-utils/issues/47)) ([98c039d](https://github.com/voxpelli/typed-utils/commit/98c039d342af3d7fee63171b6811adc9ed68c226))

## [2.2.2](https://github.com/voxpelli/typed-utils/compare/v2.2.1...v2.2.2) (2025-06-10)


### 🩹 Fixes

* remove one remaining nodejs reliance ([c4fc3af](https://github.com/voxpelli/typed-utils/commit/c4fc3afce7e2f6ae20621b9cf5b82bd17c370a83))

## [2.2.1](https://github.com/voxpelli/typed-utils/compare/v2.2.0...v2.2.1) (2025-06-09)


### 🩹 Fixes

* remove reliance on `node:assert` ([bb570f1](https://github.com/voxpelli/typed-utils/commit/bb570f14b600a36bd47a289ed51a6b806ad5b56b))

## [2.2.0](https://github.com/voxpelli/typed-utils/compare/v2.1.0...v2.2.0) (2025-06-09)


### 🌟 Features

* add `assertOptionalKeyWithType` ([#40](https://github.com/voxpelli/typed-utils/issues/40)) ([4de95dc](https://github.com/voxpelli/typed-utils/commit/4de95dcfc6b9511ee5fb1104e5bbbce3ce2cb1e8))

## [2.1.0](https://github.com/voxpelli/typed-utils/compare/v2.0.1...v2.1.0) (2025-06-09)


### 🌟 Features

* add `isOptionalKeyWithType` ([#35](https://github.com/voxpelli/typed-utils/issues/35)) ([68b780a](https://github.com/voxpelli/typed-utils/commit/68b780a2f3ea4af15f4a10ff76ec9387e877f73b))


### 🧹 Chores

* **deps:** update dependency @types/node to ^18.19.111 ([#37](https://github.com/voxpelli/typed-utils/issues/37)) ([131e057](https://github.com/voxpelli/typed-utils/commit/131e057cb93d510c4c31cdb7e409dda69011fcba))
* **deps:** update dependency knip to ^5.60.2 ([#38](https://github.com/voxpelli/typed-utils/issues/38)) ([b824749](https://github.com/voxpelli/typed-utils/commit/b8247495a6b6d528df4244e1fe198068224b9232))
* **deps:** update dependency mocha to ^11.6.0 ([#39](https://github.com/voxpelli/typed-utils/issues/39)) ([baeb9de](https://github.com/voxpelli/typed-utils/commit/baeb9dec112636d1f5b48f2ed3dbd54c0f6aa151))

## [2.0.1](https://github.com/voxpelli/typed-utils/compare/v2.0.0...v2.0.1) (2025-06-01)


### 📚 Documentation

* improve the readme with new methods ([c802169](https://github.com/voxpelli/typed-utils/commit/c80216996c601bd1de15546794189599a02f7b70))


### 🧹 Chores

* **deps:** update dependency validate-conventional-commit to ^1.0.4 ([#25](https://github.com/voxpelli/typed-utils/issues/25)) ([bc6382d](https://github.com/voxpelli/typed-utils/commit/bc6382d0a5771f317e4efbd9c371cd82ad976769))

## [2.0.0](https://github.com/voxpelli/typed-utils/compare/v1.10.2...v2.0.0) (2025-06-01)


### ⚠ BREAKING CHANGES

* require node.js `^20.11.0 || >=22.0.0`

### 🌟 Features

* add assert and is helpers ([#33](https://github.com/voxpelli/typed-utils/issues/33)) ([ccca2b2](https://github.com/voxpelli/typed-utils/commit/ccca2b2b02bd2419855a82bf80743f3b53f340d3))


### 🧹 Chores

* **deps:** update dependency @voxpelli/eslint-config to v22 ([#30](https://github.com/voxpelli/typed-utils/issues/30)) ([dfddedd](https://github.com/voxpelli/typed-utils/commit/dfddedd7c9fd7c9301f9cd5210d057dfed656006))
* **deps:** update dev dependencies ([e32fe27](https://github.com/voxpelli/typed-utils/commit/e32fe2703a95a107c06888ed9252ab04218ccf4b))
* **deps:** update dev dependencies ([8770ff8](https://github.com/voxpelli/typed-utils/commit/8770ff8e1dfb9f0ab876cb0cfc57e1f94e6f70a8))
* **deps:** update linting dependencies ([#18](https://github.com/voxpelli/typed-utils/issues/18)) ([1cb3b14](https://github.com/voxpelli/typed-utils/commit/1cb3b1430b92b57fcf3767288b0ec7c58bb23c2b))
* **deps:** update test dependencies ([#21](https://github.com/voxpelli/typed-utils/issues/21)) ([1af37ba](https://github.com/voxpelli/typed-utils/commit/1af37ba941587fc02ea858bed087ecfc3ba4f06d))
* **deps:** update type dependencies ([#19](https://github.com/voxpelli/typed-utils/issues/19)) ([925074e](https://github.com/voxpelli/typed-utils/commit/925074ec9abccebafce31b94cb3ca99697d8290e))
* require node.js `^20.11.0 || >=22.0.0` ([4b9e306](https://github.com/voxpelli/typed-utils/commit/4b9e3062d8a38a71fb3d95b5e4a48af745cf325b))
* use modern eslint script command ([c750235](https://github.com/voxpelli/typed-utils/commit/c7502351b0a164f30aed7b7062166a1553374a9e))

## [1.10.2](https://github.com/voxpelli/typed-utils/compare/v1.10.1...v1.10.2) (2024-06-29)


### 🧹 Chores

* **deps:** update dev dependencies ([51a15d1](https://github.com/voxpelli/typed-utils/commit/51a15d11ce8268d51666060de109cfb94b1973b7))
* **deps:** update to neostandard based linting ([734a2ae](https://github.com/voxpelli/typed-utils/commit/734a2ae92faf832a1ed31212827e85c4009c70a5))

## [1.10.1](https://github.com/voxpelli/typed-utils/compare/v1.10.0...v1.10.1) (2024-04-22)


### Bug Fixes

* only `pick` keys that are set ([103bc69](https://github.com/voxpelli/typed-utils/commit/103bc6907de0853fdca969d77a648f738f25c829))

## [1.10.0](https://github.com/voxpelli/typed-utils/compare/v1.9.0...v1.10.0) (2024-04-19)


### Features

* array object paths in `getValueByPath` etc ([a2fb594](https://github.com/voxpelli/typed-utils/commit/a2fb5941718950c593391f0b9961d2f57e5f0aa4))

## [1.9.0](https://github.com/voxpelli/typed-utils/compare/v1.8.0...v1.9.0) (2024-04-19)


### Features

* add `getValueByPath()` and friends ([6c2e298](https://github.com/voxpelli/typed-utils/commit/6c2e298fedece21a4a8ed1584be364a318646675))
* add `isErrorWithCode` ([0de6a4f](https://github.com/voxpelli/typed-utils/commit/0de6a4fe155e2e84f8178e200305c62793c44ac1))

## [1.8.0](https://github.com/voxpelli/typed-utils/compare/v1.7.0...v1.8.0) (2024-04-15)


### Features

* add `looksLikeAnErrnoException()` ([3168df5](https://github.com/voxpelli/typed-utils/commit/3168df517464de645b6cf11b36a18e8a4f9a93af))


### Bug Fixes

* ensure `@deprecated` is kept in exported type ([ab05a1d](https://github.com/voxpelli/typed-utils/commit/ab05a1dc1ac7bac616dc93e045dd25bd9c29032f))

## [1.7.0](https://github.com/voxpelli/typed-utils/compare/v1.6.0...v1.7.0) (2024-04-03)


### Features

* filterWithCallback() ([87591ab](https://github.com/voxpelli/typed-utils/commit/87591abea0db11141cfc3dc898d3bb74958d6d55))
* rename `isUnknownArray` to `typesafeIsArray` ([b594494](https://github.com/voxpelli/typed-utils/commit/b594494ea3fb4758c03a2e186f562b2b0f784248))

## [1.6.0](https://github.com/voxpelli/typed-utils/compare/v1.5.0...v1.6.0) (2024-03-11)


### Features

* `typedObjectKeys()` / `typedObjectKeysAll()` ([b374c92](https://github.com/voxpelli/typed-utils/commit/b374c9240290da0f4a71aac99695980dfab4e074))

## [1.5.0](https://github.com/voxpelli/typed-utils/compare/v1.4.1...v1.5.0) (2024-03-11)


### Features

* `explainVariable()` ([b89aea8](https://github.com/voxpelli/typed-utils/commit/b89aea8f20d29ca29bac80e87a439f939717602e))

## [1.4.1](https://github.com/voxpelli/typed-utils/compare/v1.4.0...v1.4.1) (2024-03-10)


### Bug Fixes

* actually export pick/omit ([e210d1b](https://github.com/voxpelli/typed-utils/commit/e210d1b0c1a3d380c37f40fb9bfe4af7b51734d5))

## [1.4.0](https://github.com/voxpelli/typed-utils/compare/v1.3.0...v1.4.0) (2024-03-10)


### Features

* release `omit()` and `pick()` ([5690ae3](https://github.com/voxpelli/typed-utils/commit/5690ae378033188a86dfbdfaa1f094dacfffca54))
