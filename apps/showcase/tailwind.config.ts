import type { Config } from "tailwindcss";
import citadelPreset from "@citadel/ui/tailwind-preset";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    // Include the ui package source for class scanning
    "../../packages/ui/src/**/*.{ts,tsx}",
  ],
  presets: [citadelPreset],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
