## 2026-03-08 - [Verified Existing Dependencies]
**Learning:** Always double-check 'package.json' for existing libraries before assuming a UX improvement (like Sonner toasts) requires a new dependency.
**Action:** Use 'grep' on 'package.json' before implementing features that might rely on common UI libraries.

## 2026-03-08 - [PR Hygiene]
**Learning:** Background processes for dev servers can create persistent log files that may accidentally be staged if not careful.
**Action:** Always run 'git status' and 'git diff --cached' before submitting to ensure no log files or lockfiles are included in the PR.
