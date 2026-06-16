## 2026-06-16 - [Enhanced Feedback & Accessibility]
**Learning:** Replacing blocking browser `alert()` calls with non-blocking `sonner` toasts significantly improves UX continuity. For global state-triggered feedback (like "Add to Cart"), placing the `toast` call inside the provider action but *outside* the state updater prevents duplicate side-effects in React Strict Mode.
**Action:** Always prefer non-blocking feedback mechanisms and ensure icon-only buttons have descriptive `aria-label` attributes for screen reader accessibility.
