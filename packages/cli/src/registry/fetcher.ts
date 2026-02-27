import { registryItemSchema, type RegistryItem } from "./schema.js";

const cache = new Map<string, RegistryItem>();

/**
 * Fetch a single registry item by name from the registry URL.
 */
export async function fetchRegistryItem(
  name: string,
  registryUrl: string
): Promise<RegistryItem> {
  if (cache.has(name)) return cache.get(name)!;

  const url = name.startsWith("http")
    ? name
    : `${registryUrl}/${name}.json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Component "${name}" not found (HTTP ${response.status} from ${url})`
    );
  }

  const json = await response.json();
  const item = registryItemSchema.parse(json);
  cache.set(item.name, item);
  return item;
}

/**
 * Recursively resolve the full dependency tree for a list of component names.
 * Returns items in topological order (dependencies first).
 */
export async function resolveTree(
  names: string[],
  registryUrl: string,
  visited = new Set<string>()
): Promise<RegistryItem[]> {
  const items: RegistryItem[] = [];

  for (const name of names) {
    if (visited.has(name)) continue;
    visited.add(name);

    const item = await fetchRegistryItem(name, registryUrl);

    // Resolve registry dependencies first (depth-first)
    if (item.registryDependencies.length > 0) {
      const deps = await resolveTree(
        item.registryDependencies,
        registryUrl,
        visited
      );
      items.push(...deps);
    }

    items.push(item);
  }

  return items;
}
