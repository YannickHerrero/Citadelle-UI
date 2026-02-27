import fs from "fs-extra";
import path from "path";
import { configSchema, type Config } from "../registry/schema.js";

const CONFIG_FILE = "citadel.json";

/**
 * Load and validate the citadel.json config from the given directory.
 */
export async function loadConfig(cwd: string): Promise<Config> {
  const configPath = path.join(cwd, CONFIG_FILE);

  if (!(await fs.pathExists(configPath))) {
    throw new Error(
      `No ${CONFIG_FILE} found in ${cwd}. Run "citadel init" first.`
    );
  }

  const raw = await fs.readJson(configPath);
  return configSchema.parse(raw);
}

/**
 * Write the citadel.json config to the given directory.
 */
export async function writeConfig(cwd: string, config: Config): Promise<void> {
  const configPath = path.join(cwd, CONFIG_FILE);
  await fs.writeJson(
    configPath,
    { $schema: "https://citadel-ui.dev/schema.json", ...config },
    { spaces: 2 }
  );
}

/**
 * Check if a citadel.json config exists in the given directory.
 */
export async function configExists(cwd: string): Promise<boolean> {
  return fs.pathExists(path.join(cwd, CONFIG_FILE));
}
