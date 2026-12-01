# AGENTS.md

Operational notes for AI agents (and humans) working in this repository. Code style, typing conventions and the module layout are in [`.github/copilot-instructions.md`](.github/copilot-instructions.md). This file covers how to check that a change is safe for the projects that depend on this package, and the traps that have caused wrong conclusions before.

## Checking a change against dependents

A change here is consumed by many projects pinning anything from `^1` to the latest major, so "the tests pass" isn't enough for a type change. The [Test External](.github/workflows/external.yml) workflow type checks the public dependents in [`dependents-data/`](dependents-data/README.md) with a **base** build (what the change is compared against) and a **head** build (the change), and fails only when head gives a dependent:

- more `tsc` errors than base, or
- an error at a location (file, line, column and error code) where base had none.

Error *messages* are not compared, because they quote this package's types and change wording whenever a signature does. A dependent's own problems (errors it already has, a failing install or build, no longer depending on this package) only produce warnings, so the dependents list never has to be kept in lockstep with them.

To run the same comparison locally against one dependent:

```sh
npm pack --pack-destination /some/dir                    # head build
npm pack @voxpelli/typed-utils@<version> --pack-destination /some/dir  # or a base build from npm
cd <dependent> && npm install --ignore-scripts
bash <this repo>/.github/scripts/diff-tsc.sh <base.tgz> <head.tgz>
```

### Dependents CI can't reach

Private dependents can't be checked by a public workflow. When a change needs them checked, do it locally and keep everything about them local: never name a private repository, quote its code or paste its results in an issue, PR, commit or comment. Aggregate counts are fine. The approach that has worked:

- **Swap every installed copy of the package, not just the top-level one.** Monorepos and pnpm installs hold several copies (nested `node_modules`, the `.pnpm` store). Find them with `find <repo> -path '*/node_modules/@voxpelli/typed-utils'`, resolve symlinks, and replace each copy's contents with the unpacked tarball.
- **Type check each package that depends on this one,** with its own `tsconfig.json`, and compare the same way as `diff-tsc.sh`.
- **Run repositories one at a time.** Some repositories import sibling checkouts through relative paths; checking several in parallel lets one read a sibling that is mid-install, which produced a false baseline of 166 "existing" errors that were 0 when run alone.
- **Always include a negative control:** a deliberately broken head build (eg. a `.d.ts` where a guard accepts no keys). If a dependent that uses the changed functions doesn't fail on the control, its result means nothing; usually the code using the function isn't in its `tsconfig.json`.
- **A dependent that needs a newer Node to install** can be installed with the engine check off (`--config.engine-strict=false` for pnpm); `tsc` doesn't depend on the Node version.

## Traps that have caused wrong conclusions

- **Same version number, different builds.** A local build and the published release both report the same `version`. npm installs a tarball by content, so swapping works, but verify it: diff the installed package against the unpacked tarball rather than trusting the version.
- **Widening a parameter type changes derived types.** Widening a generic constraint only lets more calls through, but anything derived from the signature widens too, eg. `Parameters<typeof isObjectWithKey>[1]` going from `string` to `PropertyKey`. A dependent assigning that to a `string` gets a new error. Mention it in the release notes.
- **Shared tool caches leak between projects.** tstyche keeps TypeScript installs and a version manifest in a store shared by every project on the machine (`~/.local/share/TSTyche`). Running another project's tstyche can leave a manifest that makes this repo's `npm test` crash on a TypeScript version it would never pick itself. Before concluding that "`npm test` fails on `main`", re-run in a clean environment, eg. with `TSTYCHE_STORE_PATH` pointing at an empty directory.
- **Needing `--no-verify` is a signal, not a workaround.** If the pre-push hook fails repeatedly, find out why before pushing past it.
- **Refactors to satisfy a linter must keep the behaviour.** Rewriting `[ -f package-lock.json ] && npm ci || npm install` as an if/else to please actionlint once dropped the fallback to `npm install`, breaking every dependent with an out-of-sync lock file. Test the rewritten line against the case the original handled.
- **CI coverage is decided by more than the YAML.** GitHub disables workflows with a `schedule` trigger after 60 days without repository activity, and a check only blocks a merge if it's required by the branch rules. When auditing CI, check the workflows' state (`gh api repos/{owner}/{repo}/actions/workflows`) and the branch rules, not just the files.
- **Decide on a comparison rule once, with both failure modes written down.** For "did this change break dependents", that's the false failure (a type rename changing an existing error's wording) and the false pass (a change fixing one error while adding another, keeping the count). Back each trade-off with a reproduction, not a sentence.
