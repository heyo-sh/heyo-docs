import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

test("gives blank code lines a height of their own", () => {
  const css = readFileSync(
    new URL("../src/theme/heyo/global.css", import.meta.url),
    "utf8",
  );
  expect(css.match(/\.heyo-docs-code \.shiki \.line \{[^}]*\}/)?.[0]).toContain(
    "min-height: 1lh",
  );
});
