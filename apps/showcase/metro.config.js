const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const {
  withStorybook,
} = require("@storybook/react-native/metro/withStorybook");
const path = require("path");

// Find the project and workspace root
const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, "../..");

const config = getDefaultConfig(projectRoot);

// 1. Watch all files within the monorepo
config.watchFolders = [monorepoRoot];

// 2. Let Metro know where to resolve packages from
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(monorepoRoot, "node_modules"),
];

// 3. Force resolving nested packages from the app's node_modules
config.resolver.disableHierarchicalLookup = true;

// Apply NativeWind first, then Storybook
const nativeWindConfig = withNativeWind(config, {
  input: "./global.css",
});

module.exports = withStorybook(nativeWindConfig, {
  // Set EXPO_PUBLIC_STORYBOOK_ENABLED=true to include Storybook in the bundle
  enabled: process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === "true",
  configPath: "./.rnstorybook",
});
