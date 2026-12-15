import { mkdir, readFile, writeFile } from "node:fs/promises";

// Tailwind resolves @source relative to the published stylesheet. Include all
// runtime chunks, not just the entrypoint, when building the host's CSS.
const css = await readFile("src/theme/heyo/global.css", "utf8");
await mkdir("dist/theme", { recursive: true });
await writeFile(
  "dist/theme/heyo.css",
  css.replace('@source "../../";', '@source "../";'),
);
