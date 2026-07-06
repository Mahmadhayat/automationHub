## 2025-05-14 - Explicit Label-Input Association
**Learning:** In this codebase, the standard `Input` component does not automatically generate or link an ID to its parent or sibling `Label`. Accessibility (a11y) for forms must be manually ensured by providing explicit `id` props to `Input` and corresponding `htmlFor` props to `Label`.
**Action:** Always verify that form inputs in `AuthModal` or dashboard components have explicit `id` and `htmlFor` pairings.
