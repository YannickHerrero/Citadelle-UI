/**
 * Registry manifest — defines which components are available via the CLI,
 * their source files, npm dependencies, and inter-component dependencies.
 */

export interface RegistryEntry {
  /** Component identifier (used in `citadel add <name>`) */
  name: string;
  /** Human-readable description */
  description: string;
  /** Source file paths relative to packages/ui/ */
  files: Array<{
    path: string;
    type: "registry:ui" | "registry:lib" | "registry:hook" | "registry:component";
  }>;
  /** npm dependencies the consumer needs */
  dependencies: string[];
  /** npm devDependencies the consumer needs */
  devDependencies: string[];
  /** Other registry component names this depends on */
  registryDependencies: string[];
}

const registry: RegistryEntry[] = [
  // Utilities
  {
    name: "utils",
    description: "Core utility functions (cn helper for class merging)",
    files: [
      { path: "src/lib/utils.ts", type: "registry:lib" },
    ],
    dependencies: ["clsx", "tailwind-merge"],
    devDependencies: [],
    registryDependencies: [],
  },

  // Components
  {
    name: "text",
    description: "Styled Text component with NativeWind className support",
    files: [
      { path: "src/components/text/text.tsx", type: "registry:ui" },
    ],
    dependencies: [],
    devDependencies: [],
    registryDependencies: ["utils"],
  },
  {
    name: "button",
    description: "Pressable button with multiple variants and sizes",
    files: [
      { path: "src/components/button/button.tsx", type: "registry:ui" },
    ],
    dependencies: ["class-variance-authority"],
    devDependencies: [],
    registryDependencies: ["utils", "text"],
  },
  {
    name: "card",
    description: "Container component for grouping related content",
    files: [
      { path: "src/components/card/card.tsx", type: "registry:ui" },
    ],
    dependencies: [],
    devDependencies: [],
    registryDependencies: ["utils", "text"],
  },
];

export default registry;
