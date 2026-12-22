---
name: verify
description: Builds the @vivancedata/ui package with tsup and loads the built CommonJS bundle in Node to check the components are exported.
---

# Verify @vivancedata/ui builds and loads

This repo is a component library: there is no app or dev server to boot. The runnable thing is the bundle that consumers import.

1. Install: `npm ci`
2. Build: `npm run build` (tsup writes `dist/index.js`, `dist/index.mjs` and the `.d.ts` files; it should end with `DTS ⚡️ Build success`).
3. Load the bundle the way a CommonJS consumer does:

   ```bash
   node -e "const ui=require('./dist/index.js'); console.log(Object.keys(ui).length, typeof ui.Button, typeof ui.cn)"
   ```

   Expected: `189 object function` (the count grows when exports are added to `src/index.ts`; `undefined` for `Button` or a throw means the build or an export is broken).

4. If you added or renamed a component, check it is in that list:

   ```bash
   node -e "console.log(Object.keys(require('./dist/index.js')).join(' '))" | tr ' ' '\n' | grep -i '<Name>'
   ```

5. `dist/` is committed. If your change is not meant to ship a new build, put it back: `git checkout -- dist/`. Nothing keeps running, so there is nothing to stop.

Rendering behaviour is covered by `npm run test:coverage` (Vitest, jsdom), not by this skill.

The top features, each with its check, are in `features/README.md`.
