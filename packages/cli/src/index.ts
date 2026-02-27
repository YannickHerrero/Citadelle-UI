import { Command } from "commander";

const program = new Command()
  .name("citadel")
  .description("Add Citadel UI components to your Expo / React Native project")
  .version("0.1.0");

// Commands are registered in subsequent commits
// program.addCommand(init);
// program.addCommand(add);

program.parse();
