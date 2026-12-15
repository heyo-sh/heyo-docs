# Releasing Heyo Docs

Packages are versioned with [Changesets](https://github.com/changesets/changesets)
and published only by GitHub Actions.

## One-time repository setup

1. In npm, verify that the account creating the token is a member of the
   `@heyo-sh` organization. It must be able to publish organization packages.
   Do not try to create either package in npm's UI: the first release
   creates `@heyo-sh/heyo-docs` and `@heyo-sh/create-heyo-docs` automatically.
2. For the first publish only, create an npm automation or granular token with
   publish access to those two packages (or to the `@heyo-sh` scope).
3. In GitHub, create an environment named `npm` and restrict it to `main`. Do
   not add required reviewers: merging a changeset into `main` is the release
   decision.
4. Add the token as the `NPM_TOKEN` secret in that `npm` environment. Do not add
   it as a repository-wide secret.
5. In npm, enable 2FA for the owning account or organization and grant only the
   required maintainers publish access.
6. Install the organization's `heyo-release` GitHub App on the repository and
   add it to the bypass list of the `main` ruleset. Set the
   `HEYO_RELEASE_CLIENT_ID` variable and the `HEYO_RELEASE_PRIVATE_KEY` secret,
   and both again as Dependabot secrets for `dependabot-automerge.yml`. The app
   commits the versions to `main`; `GITHUB_TOKEN` cannot bypass the ruleset,
   and the pushes and merges it makes do not start workflows.
7. After the packages exist on npm, configure each package's **Trusted Publisher**
   for the `heyo-sh/heyo-docs` repository, the `release.yml` workflow, and the `npm`
   environment. Then remove `NPM_TOKEN`. The workflow has the required OIDC
   permission and npm will use short-lived credentials automatically.

## Normal release flow

Merge = release: there is no version pull request and no approval step.

1. For every user-facing change, run `bun run changeset`, choose the smallest
   correct semver bump and commit the generated file with the change.
2. Merge the pull request into `main` (or turn on auto-merge when opening it).
3. The **Release** workflow verifies `main` with the full CI. The `heyo-release`
   app then runs `bun run version-packages`, commits the versions and
   changelogs straight to `main`, publishes them to npm and creates the tags
   and GitHub Releases.

A merge without changesets only runs the verification. When several pull
requests land in quick succession, the newest Release run versions all of their
changesets together and the older runs end with a notice. If publishing fails
after the version commit landed, fix the cause and start **Release** by hand on
`main` (Actions → Release → Run workflow): a manual run publishes every version
that is not on npm yet. Re-running the failed run does nothing, because `main`
has moved on.

Changes to a published package, including pinned runtime dependency updates,
still need a changeset to create a new version.

Never publish from a local machine. Use `bun pm pack --dry-run` locally to
inspect the files that a future release would contain.
