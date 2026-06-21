## 2026-06-21 - Accessible Feedback Patterns
**Learning:** Replaced blocking `alert()` calls with `sonner` toasts to improve UX flow. Enhanced icon-only buttons with descriptive `aria-label` and implemented dynamic `aria-label` for the cart trigger to provide immediate context on state changes (item count) for screen readers.
**Action:** Always prefer non-blocking notifications for action feedback and ensure dynamic UI elements (like counts) are reflected in ARIA attributes.
