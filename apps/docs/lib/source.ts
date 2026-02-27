import { docs } from "@/.source";
import { loader } from "fumadocs-core/source";
import { createMDXSource } from "fumadocs-mdx";

const mdxSource = createMDXSource(docs.docs, docs.meta);

// fumadocs-mdx@11 returns files as a function, but fumadocs-core@15.8 expects an array.
// Resolve the function to get the actual array of virtual files.
const files = (mdxSource.files as unknown as (rootDir: string) => typeof mdxSource.files)(
  ""
);

export const source = loader({
  baseUrl: "/docs",
  source: { files },
});
