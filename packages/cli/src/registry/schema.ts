import { z } from "zod";

// ---------------------------------------------------------------------------
// Config file (citadel.json) in the consuming project
// ---------------------------------------------------------------------------

export const configSchema = z.object({
  $schema: z.string().optional(),
  aliases: z.object({
    /** Where UI components are placed, e.g. "~/components/ui" */
    ui: z.string().default("~/components/ui"),
    /** Where library utilities are placed, e.g. "~/lib" */
    lib: z.string().default("~/lib"),
    /** Where hooks are placed, e.g. "~/hooks" */
    hooks: z.string().default("~/hooks"),
  }),
  /** Base URL of the component registry */
  registryUrl: z
    .string()
    .default("https://citadel-ui.dev/r"),
});

export type Config = z.infer<typeof configSchema>;

// ---------------------------------------------------------------------------
// Registry item (a single component JSON file)
// ---------------------------------------------------------------------------

export const registryFileSchema = z.object({
  /** Relative source path within the registry (e.g. "components/ui/button.tsx") */
  path: z.string(),
  /** The actual source code */
  content: z.string(),
  /** What kind of file this is */
  type: z.enum(["registry:ui", "registry:lib", "registry:hook", "registry:component"]),
  /** Optional override for the target path in the consumer project */
  target: z.string().optional(),
});

export type RegistryFile = z.infer<typeof registryFileSchema>;

export const registryItemSchema = z.object({
  /** Component identifier, e.g. "button" */
  name: z.string(),
  /** Type of registry entry */
  type: z.enum(["registry:ui", "registry:lib", "registry:hook", "registry:component"]),
  /** Human-readable description */
  description: z.string().optional(),
  /** npm dependencies to install */
  dependencies: z.array(z.string()).default([]),
  /** npm devDependencies to install */
  devDependencies: z.array(z.string()).default([]),
  /** Other registry items this depends on (resolved recursively) */
  registryDependencies: z.array(z.string()).default([]),
  /** Source files to copy into the consumer project */
  files: z.array(registryFileSchema),
});

export type RegistryItem = z.infer<typeof registryItemSchema>;

// ---------------------------------------------------------------------------
// Registry index (list of all available components)
// ---------------------------------------------------------------------------

export const registryIndexItemSchema = z.object({
  name: z.string(),
  type: z.string(),
  description: z.string().optional(),
  dependencies: z.array(z.string()).default([]),
  registryDependencies: z.array(z.string()).default([]),
});

export const registryIndexSchema = z.object({
  name: z.string(),
  items: z.array(registryIndexItemSchema),
});

export type RegistryIndex = z.infer<typeof registryIndexSchema>;
