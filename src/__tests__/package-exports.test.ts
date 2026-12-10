/**
 * Consumers import single components through the "./components/*" subpath so
 * a server component pulls in one "use client" module, not every client
 * module the barrel reaches (issue #6). Every component file must resolve
 * through the export map to itself.
 */
import { readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
const componentsDir = path.resolve(__dirname, "../components");
const components = readdirSync(componentsDir).filter((file) => /\.tsx?$/.test(file));

describe("package exports", () => {
  it.each(components)("resolves @vivancedata/ui/components/%s", (file) => {
    const specifier = `@vivancedata/ui/components/${file.replace(/\.tsx?$/, "")}`;
    expect(require.resolve(specifier)).toBe(path.join(componentsDir, file));
  });
});
