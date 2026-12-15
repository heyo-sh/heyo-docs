# Changesets

Run `bun run changeset` for every user-facing package change. Choose the smallest
appropriate semver bump and describe the change in plain language. Do not add a
changeset for documentation-only, CI-only, or internal test-only changes.

Merging a pull request with a changeset into `main` releases it: the Release
workflow verifies `main`, commits the new versions and changelogs, publishes
them to npm and creates the tags and GitHub Releases. There is no separate
release pull request and no approval step.
