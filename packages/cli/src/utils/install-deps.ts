import { execa } from "execa";
import fs from "fs-extra";
import path from "path";
import type { RegistryItem } from "../registry/schema.js";

/**
 * Install npm dependencies required by the resolved registry items.
 * Uses `npx expo install` for Expo projects, `pnpm add` otherwise.
 */
export async function installDependencies(
  items: RegistryItem[],
  cwd: string
): Promise<{ deps: string[]; devDeps: string[] }> {
  // Collect all unique dependencies
  const deps = [...new Set(items.flatMap((i) => i.dependencies))];
  const devDeps = [...new Set(items.flatMap((i) => i.devDependencies))];

  if (deps.length === 0 && devDeps.length === 0) {
    return { deps, devDeps };
  }

  const isExpo = await detectExpo(cwd);
  const pm = await detectPackageManager(cwd);

  if (deps.length > 0) {
    if (isExpo) {
      await execa("npx", ["expo", "install", ...deps], { cwd, stdio: "pipe" });
    } else {
      await execa(pm, ["add", ...deps], { cwd, stdio: "pipe" });
    }
  }

  if (devDeps.length > 0) {
    await execa(pm, ["add", "-D", ...devDeps], { cwd, stdio: "pipe" });
  }

  return { deps, devDeps };
}

async function detectExpo(cwd: string): Promise<boolean> {
  try {
    const pkg = await fs.readJson(path.join(cwd, "package.json"));
    return !!(pkg.dependencies?.expo || pkg.devDependencies?.expo);
  } catch {
    return false;
  }
}

async function detectPackageManager(cwd: string): Promise<string> {
  // Check for lockfiles in order of preference
  if (await fs.pathExists(path.join(cwd, "pnpm-lock.yaml"))) return "pnpm";
  if (await fs.pathExists(path.join(cwd, "bun.lockb"))) return "bun";
  if (await fs.pathExists(path.join(cwd, "yarn.lock"))) return "yarn";
  return "npm";
}
