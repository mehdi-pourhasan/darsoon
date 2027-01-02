import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export const darsikhoonNextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  transpilePackages: ["@darsikhoon/frontend-shared", "@darsikhoon/ui"],
  outputFileTracingRoot: repoRoot,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};
