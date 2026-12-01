# Dependents data

The public projects that the [Test External](../.github/workflows/external.yml) workflow type checks against both a base and a head build of `@voxpelli/typed-utils`. A project fails the check only if `tsc` reports more errors with head than with base, or an error at a location (file, line, column and error code) where base had none. A project's own problems, such as errors it already has, an install or build that fails, or no longer depending on this package, only result in warnings, so this list doesn't need to be kept in lockstep with the dependents.

* `source-manual.json` – public GitHub repositories (`owner/repo`) that depend on `@voxpelli/typed-utils`. Found with a GitHub code search for `"@voxpelli/typed-utils" filename:package.json`. Private repositories can't be checked out by this workflow and are left out.
* `failures.json` – projects to skip, eg. because they can't be installed or type checked for reasons unrelated to this package. The workflow can retest them with its `retestFailures` input.
* `joined.json` – the list the workflow uses: `source-manual.json` minus `failures.json`. Regenerate it with `npm run dependents`.
