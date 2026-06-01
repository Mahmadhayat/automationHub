## 2026-06-01 - Cart Accessibility and Feedback
**Learning:** Replacing blocking browser `alert()` calls with non-blocking `sonner` toasts improves the user's flow and makes the application feel more modern and responsive. Additionally, for dynamic interfaces like a shopping cart, using `aria-live="polite"` on status elements (like item counts) ensures that screen reader users are informed of changes without being interrupted.
**Action:** Always prefer toasts for non-critical confirmations and ensure all dynamic UI updates have appropriate ARIA live regions.
