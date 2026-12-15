import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

import {
  packageManagerField,
  packageManagerInstallCommand,
} from "./package-manager";
import { assertProjectName } from "./project-name";
import { deployments, templates, type CreateOptions } from "./types";
import { copyTemplate, mergePackageJson, readJson, writeJson } from "./utils";

const packageRoot = resolve(import.meta.dirname, "..");

export async function scaffoldProject(
  options: CreateOptions,
): Promise<{ projectPath: string }> {
  const cwd = options.cwd ?? process.cwd();
  const projectName = assertProjectName(options.projectName);
  if (!templates.includes(options.template))
    throw new Error(`Unsupported template: ${options.template}`);
  if (!deployments.includes(options.deployment))
    throw new Error(`Unsupported deployment: ${options.deployment}`);
  const projectPath = resolve(cwd, projectName);
  if (existsSync(projectPath))
    throw new Error(`Directory already exists: ${projectPath}`);

  const placeholders = {
    PROJECT_NAME: projectName,
    HEYO_DOCS_VERSION: options.heyoDocsVersion ?? "latest",
    PACKAGE_MANAGER: packageManagerField(options.packageManager),
  };
  const templatePath = join(packageRoot, "templates", options.template);
  const deploymentPath = join(
    packageRoot,
    "deployments",
    options.deployment,
    options.template,
  );
  await mkdir(projectPath, { recursive: true });
  await copyTemplate(templatePath, projectPath, placeholders);
  if (options.packageManager === "yarn")
    await writeFile(
      join(projectPath, ".yarnrc.yml"),
      "nodeLinker: node-modules\n",
    );

  const basePackage = await readJson<Record<string, unknown>>(
    join(projectPath, "package.json"),
  );
  const overlayPackage =
    options.deployment === "later"
      ? {}
      : await readJson<Record<string, unknown>>(
          join(deploymentPath, "package.json"),
        );
  if (options.deployment !== "later") {
    await copyOverlay(deploymentPath, projectPath, placeholders);
  }
  await writeJson(
    join(projectPath, "package.json"),
    mergePackageJson(basePackage, overlayPackage),
  );
  if (options.install)
    await installDependencies(projectPath, options.packageManager);
  return { projectPath };
}

async function copyOverlay(
  source: string,
  destination: string,
  placeholders: Record<string, string>,
): Promise<void> {
  const entries = await readdir(source, { withFileTypes: true });
  await Promise.all(
    entries
      .filter((entry) => entry.name !== "package.json")
      .map(async (entry) => {
        const sourcePath = join(source, entry.name);
        const destinationPath = join(destination, entry.name);
        return copyTemplate(sourcePath, destinationPath, placeholders);
      }),
  );
}

async function installDependencies(
  projectPath: string,
  packageManager: CreateOptions["packageManager"],
): Promise<void> {
  const command = packageManagerInstallCommand(packageManager);
  const [executable, ...arguments_] = command;
  await new Promise<void>((resolveInstall, rejectInstall) => {
    const child = spawn(executable, arguments_, {
      cwd: projectPath,
      stdio: "inherit",
    });
    child.once("error", rejectInstall);
    child.once("close", (exitCode) => {
      if (exitCode === 0) return resolveInstall();
      rejectInstall(
        new Error(`Dependency installation failed with ${command.join(" ")}.`),
      );
    });
  });
}
