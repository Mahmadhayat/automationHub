## 2026-04-04 - Improve cart feedback and accessibility

**Learning:** Replacing blocking browser `alert()` with toast notifications significantly improves the perceived smoothness of the application. Using `aria-live="polite"` on dynamic content like cart quantities ensures screen reader users are informed of updates without being interrupted.

**Action:** Always prefer non-blocking feedback for async or terminal operations. Ensure dynamic UI updates are announced via ARIA live regions.
