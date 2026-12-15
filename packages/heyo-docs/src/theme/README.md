# Documentation UI

`heyo/` owns the HEYO layout, navigation and branding. `components/` contains the documentation, changelog, OpenAPI and MDX views. `DocsApp` composes them without a theme option. Use components and semantic tokens from `@heyo-sh/heyo-ui` rather than copying primitives into the runtime.

The Vite and Astro adapters load `heyo/global.css` through `virtual:heyo-docs-theme.css`. The mode provider and bootstrap script apply the user's light/dark/system preference before and after hydration.
