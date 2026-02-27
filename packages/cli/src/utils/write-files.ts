import fs from "fs-extra";
import path from "path";
import type { Config, RegistryItem } from "../registry/schema.js";
import { resolveAlias } from "./resolve-alias.js";

/**
 * Write registry item files to the consumer's project.
 * Returns an array of relative paths that were created.
 */
export async function writeFiles(
  items: RegistryItem[],
  config: Config,
  cwd: string,
  overwrite: boolean
): Promise<string[]> {
  const created: string[] = [];

  for (const item of items) {
    for (const file of item.files) {
      // Determine target directory based on file type
      const targetDir = getTargetDir(file.type, config, cwd);

      // Use the target path if specified, otherwise derive from the source path
      const fileName = file.target ?? path.basename(file.path);
      const targetPath = path.join(targetDir, fileName);

      // Check if file already exists
      if (!overwrite && (await fs.pathExists(targetPath))) {
        continue;
      }

      await fs.ensureDir(path.dirname(targetPath));
      await fs.writeFile(targetPath, file.content, "utf-8");
      created.push(path.relative(cwd, targetPath));
    }
  }

  return created;
}

function getTargetDir(
  fileType: string,
  config: Config,
  cwd: string
): string {
  switch (fileType) {
    case "registry:ui":
      return resolveAlias(config.aliases.ui, cwd);
    case "registry:lib":
      return resolveAlias(config.aliases.lib, cwd);
    case "registry:hook":
      return resolveAlias(config.aliases.hooks, cwd);
    case "registry:component":
    default:
      return resolveAlias(config.aliases.ui, cwd);
  }
}
