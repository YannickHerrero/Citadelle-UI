import { Command } from "commander";
import prompts from "prompts";
import ora from "ora";
import kleur from "kleur";
import { configExists, writeConfig } from "../utils/config.js";
import type { Config } from "../registry/schema.js";

export const init = new Command()
  .name("init")
  .description("Initialize Citadel UI in your project")
  .option("-c, --cwd <cwd>", "working directory", process.cwd())
  .option("-y, --yes", "skip prompts and use defaults", false)
  .action(async (opts) => {
    const cwd = opts.cwd;

    // Check if already initialized
    if (await configExists(cwd)) {
      const { overwrite } = await prompts({
        type: "confirm",
        name: "overwrite",
        message: "citadel.json already exists. Overwrite?",
        initial: false,
      });

      if (!overwrite) {
        console.log(kleur.yellow("Aborted."));
        return;
      }
    }

    let config: Config;

    if (opts.yes) {
      // Use defaults
      config = {
        aliases: {
          ui: "~/components/ui",
          lib: "~/lib",
          hooks: "~/hooks",
        },
        registryUrl: "https://citadel-ui.dev/r",
      };
    } else {
      const answers = await prompts([
        {
          type: "text",
          name: "ui",
          message: "Where should UI components be placed?",
          initial: "~/components/ui",
        },
        {
          type: "text",
          name: "lib",
          message: "Where should library utilities be placed?",
          initial: "~/lib",
        },
        {
          type: "text",
          name: "hooks",
          message: "Where should hooks be placed?",
          initial: "~/hooks",
        },
        {
          type: "text",
          name: "registryUrl",
          message: "Registry URL (change only for custom registries)",
          initial: "https://citadel-ui.dev/r",
        },
      ]);

      config = {
        aliases: {
          ui: answers.ui,
          lib: answers.lib,
          hooks: answers.hooks,
        },
        registryUrl: answers.registryUrl,
      };
    }

    const spinner = ora("Writing citadel.json...").start();
    await writeConfig(cwd, config);
    spinner.succeed("Created citadel.json");

    console.log();
    console.log(kleur.green("Citadel UI initialized successfully!"));
    console.log();
    console.log("Next steps:");
    console.log(`  ${kleur.cyan("citadel add button")}  — add a component`);
    console.log(`  ${kleur.cyan("citadel add --all")}   — add all components`);
  });
