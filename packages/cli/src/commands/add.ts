import { Command } from "commander";
import prompts from "prompts";
import ora from "ora";
import kleur from "kleur";
import { loadConfig } from "../utils/config.js";
import { resolveTree } from "../registry/fetcher.js";
import { writeFiles } from "../utils/write-files.js";
import { installDependencies } from "../utils/install-deps.js";

export const add = new Command()
  .name("add")
  .description("Add Citadel UI components to your project")
  .argument("[components...]", "component names to add (e.g. button card)")
  .option("-y, --yes", "skip confirmation prompt", false)
  .option("-o, --overwrite", "overwrite existing files", false)
  .option("-c, --cwd <cwd>", "working directory", process.cwd())
  .action(async (components: string[], opts) => {
    const cwd = opts.cwd;

    // 1. Load config
    let config;
    try {
      config = await loadConfig(cwd);
    } catch (error) {
      console.error(
        kleur.red(
          'No citadel.json found. Run "citadel init" first.'
        )
      );
      process.exit(1);
    }

    if (!components.length) {
      console.error(
        kleur.red(
          "No components specified. Usage: citadel add <component...>"
        )
      );
      console.log();
      console.log("Examples:");
      console.log(`  ${kleur.cyan("citadel add button")}`);
      console.log(`  ${kleur.cyan("citadel add button card text")}`);
      process.exit(1);
    }

    // 2. Resolve the full dependency tree
    const resolveSpinner = ora("Resolving components...").start();
    let items;
    try {
      items = await resolveTree(components, config.registryUrl);
    } catch (error) {
      resolveSpinner.fail("Failed to resolve components");
      console.error(
        kleur.red(
          error instanceof Error ? error.message : String(error)
        )
      );
      process.exit(1);
    }
    resolveSpinner.succeed(
      `Resolved ${items.length} component(s): ${kleur.cyan(
        items.map((i) => i.name).join(", ")
      )}`
    );

    // 3. Confirm
    if (!opts.yes) {
      const { proceed } = await prompts({
        type: "confirm",
        name: "proceed",
        message: `Install ${items.length} component(s)?`,
        initial: true,
      });

      if (!proceed) {
        console.log(kleur.yellow("Aborted."));
        return;
      }
    }

    // 4. Write files
    const writeSpinner = ora("Writing component files...").start();
    const created = await writeFiles(items, config, cwd, opts.overwrite);
    if (created.length > 0) {
      writeSpinner.succeed(`Created ${created.length} file(s)`);
      for (const file of created) {
        console.log(`  ${kleur.green("+")} ${file}`);
      }
    } else {
      writeSpinner.info("No new files written (already exist)");
    }

    // 5. Install npm dependencies
    const allDeps = items.flatMap((i) => i.dependencies);
    const allDevDeps = items.flatMap((i) => i.devDependencies);

    if (allDeps.length > 0 || allDevDeps.length > 0) {
      const depSpinner = ora("Installing dependencies...").start();
      try {
        const { deps, devDeps } = await installDependencies(items, cwd);
        depSpinner.succeed(
          `Installed ${deps.length} dep(s)${
            devDeps.length > 0 ? `, ${devDeps.length} devDep(s)` : ""
          }`
        );
      } catch (error) {
        depSpinner.warn(
          "Could not auto-install dependencies. Install manually:"
        );
        if (allDeps.length > 0) {
          console.log(`  ${kleur.cyan(`pnpm add ${allDeps.join(" ")}`)}`);
        }
        if (allDevDeps.length > 0) {
          console.log(
            `  ${kleur.cyan(`pnpm add -D ${allDevDeps.join(" ")}`)}`
          );
        }
      }
    }

    console.log();
    console.log(kleur.green("Done!"));
  });
