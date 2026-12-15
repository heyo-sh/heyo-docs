import { existsSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Imports the HEYO stylesheet and explicitly gives Tailwind the host
 * application's source directories. The published theme stylesheet can only
 * discover Heyo Docs classes on its own; without these sources, utilities used
 * by the application's routes, components, and MDX are omitted from the final
 * stylesheet.
 */
export function themeStylesheet(sourceDirectories: string[]): string {
  const sources = [
    ...new Set(sourceDirectories.map((source) => resolve(source))),
  ].filter(existsSync);
  return [
    '@import "@heyo-sh/heyo-docs/theme/heyo.css";',
    ...sources.map((source) => `@source ${JSON.stringify(source)};`),
    "",
  ].join("\n");
}

/** Common source roots used by React Router and Astro projects. */
export function themeSourceDirectories(root: string, contentDirectory: string) {
  return [resolve(root, "app"), resolve(root, "src"), contentDirectory];
}
