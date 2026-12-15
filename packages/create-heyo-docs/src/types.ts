export const templates = ["react-router", "astro"] as const;
export const deployments = ["cloudflare", "later"] as const;
export type Template = (typeof templates)[number];
export type Deployment = (typeof deployments)[number];
export type PackageManager = "bun" | "pnpm" | "npm" | "yarn";

export interface CreateOptions {
  projectName: string;
  template: Template;
  deployment: Deployment;
  packageManager: PackageManager;
  install: boolean;
  cwd?: string;
  heyoDocsVersion?: string;
}

export interface DetectedPackageManager {
  name: PackageManager;
  version?: string;
}
