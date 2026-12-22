# Top features

What an app importing `@vivancedata/ui` relies on, each with a check. Run `npm ci && npm run build` first. Rerun
these after changing an export or the boundary checker, and fix this file when one drifts.

| Feature | Check | Expect |
|---|---|---|
| Import components from the built bundle | `node -e "const ui=require('./dist/index.js'); console.log(Object.keys(ui).length, typeof ui.Button, typeof ui.cn)"` | `189 object function` |
| Resolve every documented export path | `npx vitest run src/__tests__/package-exports.test.ts` | all tests pass |
| Stop an app forking a shared component | in an app whose `src/components/ui/card.tsx` defines its own `Card`: `npx vivance-ui-boundary` | exit 1, `card.tsx forks @vivancedata/ui "card"` and the re-export to use |
