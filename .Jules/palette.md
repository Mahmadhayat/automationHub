## 2025-05-14 - Initializing Shadow UI Utilities
**Learning:** UI utility libraries like `sonner` may be present in `package.json` and `components/ui` but remain non-functional if the provider/toaster isn't rendered in the root layout. This leads to a silent failure of UX feedback.
**Action:** Always verify that global UI providers (Toasters, TooltipProviders, etc.) are explicitly rendered in `app/layout.js` before implementing feedback logic.
