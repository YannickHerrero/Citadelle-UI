import { Command } from "commander";
import { init } from "./commands/init.js";

const program = new Command()
  .name("citadel")
  .description("Add Citadel UI components to your Expo / React Native project")
  .version("0.1.0");

program.addCommand(init);

program.parse();
