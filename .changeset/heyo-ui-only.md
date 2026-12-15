---
"@heyo-sh/heyo-docs": major
"@heyo-sh/create-heyo-docs": major
---

Use heyo-ui for all documentation sites. Remove `theme` from `heyo-docs.config.ts`, omit `--theme` from creator commands, and remove named theme imports and `theme`/`themeComponents` props from `<DocsApp>`. Keep the virtual CSS import and `mode` setting for light, dark or system appearance.

Next.js adapters, starters and Vercel deployment presets are no longer provided. Use the React Router or Astro starter with `--deployment cloudflare` or `--deployment later` to configure hosting yourself. Existing Next.js or Vercel projects should stay on their previous major until migrated.
