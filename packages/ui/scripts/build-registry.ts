/**
 * Build script that reads component source files and generates
 * static JSON registry files for the CLI to consume.
 *
 * Usage: npx tsx scripts/build-registry.ts
 *
 * Output: registry/<name>.json for each component
 *         registry/index.json with the full component index
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packageRoot = path.resolve(__dirname, "..");

// Dynamic import of the registry config
async function main() {
  // We read the registry config as TypeScript via tsx
  const { default: registry } = await import("../registry.config.js");

  const outputDir = path.join(packageRoot, "registry");
  fs.mkdirSync(outputDir, { recursive: true });

  const indexItems: Array<{
    name: string;
    type: string;
    description: string;
    dependencies: string[];
    registryDependencies: string[];
  }> = [];

  for (const entry of registry) {
    // Read source files and embed content
    const files = entry.files.map(
      (file: { path: string; type: string }) => {
        const filePath = path.join(packageRoot, file.path);
        const content = fs.readFileSync(filePath, "utf-8");

        // Rewrite internal imports (../../lib/utils → ~/lib/utils)
        const rewritten = rewriteImports(content);

        return {
          path: file.path,
          content: rewritten,
          type: file.type,
          target: path.basename(file.path),
        };
      }
    );

    const registryItem = {
      name: entry.name,
      type: entry.files[0]?.type ?? "registry:ui",
      description: entry.description,
      dependencies: entry.dependencies,
      devDependencies: entry.devDependencies,
      registryDependencies: entry.registryDependencies,
      files,
    };

    // Write individual component JSON
    fs.writeFileSync(
      path.join(outputDir, `${entry.name}.json`),
      JSON.stringify(registryItem, null, 2)
    );

    // Add to index
    indexItems.push({
      name: entry.name,
      type: registryItem.type,
      description: entry.description,
      dependencies: entry.dependencies,
      registryDependencies: entry.registryDependencies,
    });

    console.log(`  + ${entry.name}.json`);
  }

  // Write the index file
  const index = {
    name: "Citadel UI",
    items: indexItems,
  };
  fs.writeFileSync(
    path.join(outputDir, "index.json"),
    JSON.stringify(index, null, 2)
  );

  console.log(`  + index.json`);
  console.log();
  console.log(`Built ${registry.length} registry entries → registry/`);
}

/**
 * Rewrite relative imports to use the ~ alias convention,
 * so copied files work in the consumer's project.
 */
function rewriteImports(content: string): string {
  return content
    // ../../lib/utils → ~/lib/utils
    .replace(
      /from\s+["']\.\.\/\.\.\/lib\/(\w+)["']/g,
      'from "~/lib/$1"'
    )
    // ../text or ../text/index → ~/components/ui/text
    .replace(
      /from\s+["']\.\.\/(\w+)(?:\/index)?["']/g,
      'from "~/components/ui/$1"'
    );
}

main().catch((err) => {
  console.error("Failed to build registry:", err);
  process.exit(1);
});
