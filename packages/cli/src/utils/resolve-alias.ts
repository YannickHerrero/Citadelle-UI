import path from "path";

/**
 * Resolve a path alias (e.g. "~/components/ui") to an absolute path.
 *
 * Supported patterns:
 * - "~/..." → relative to cwd
 * - Absolute paths → returned as-is
 * - Relative paths → resolved from cwd
 */
export function resolveAlias(alias: string, cwd: string): string {
  if (alias.startsWith("~/")) {
    return path.join(cwd, alias.slice(2));
  }

  if (path.isAbsolute(alias)) {
    return alias;
  }

  return path.resolve(cwd, alias);
}
