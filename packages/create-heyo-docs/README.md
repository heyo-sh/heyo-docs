# Create Heyo Docs

Create a standalone, production-ready documentation site with Heyo Docs. Choose React Router or Astro. Both use heyo-ui and can deploy to Cloudflare.

## Create a project

Run the creator without arguments to choose the project directory, framework,
deployment target and package manager interactively. It prints the
appropriate `cd` and development-server commands when it finishes.

```bash
# pnpm
pnpm create @heyo-sh/heyo-docs

# npm
npm create @heyo-sh/heyo-docs@latest

# Yarn
yarn dlx @heyo-sh/create-heyo-docs

# Bun
bun create @heyo-sh/heyo-docs
```

The creator works with pnpm, npm, Yarn, and Bun. In projects targeting Cloudflare,
the `deploy` script builds the site before publishing it, so prerendered pages and
assets always come from the current source. You can still run `build` separately
to check the output before deploying.

## Options

Passing options makes the creator non-interactive; include a project-directory
argument when using them in automation.

| Option              | Values                       |
| ------------------- | ---------------------------- |
| `--template`        | `react-router`, `astro`      |
| `--deployment`      | `cloudflare`, `later`        |
| `--package-manager` | `bun`, `pnpm`, `npm`, `yarn` |
| `--no-install`      | Skip dependency installation |

Read the [full documentation](https://heyo.sh) for configuration, content, components, framework integrations, and deployment.

## License

[MIT](https://github.com/heyo-sh/heyo-docs/blob/main/LICENSE)
