## 2026-05-30 - Enhanced Cart & Wishlist Accessibility and Feedback
**Learning:** Replaced blocking browser `alert()` calls with `sonner` toasts and added `aria-live="polite"` to dynamic cart quantities. This ensures that visual updates are announced to screen readers while maintaining a modern, non-disruptive user experience.
**Action:** Always prefer non-blocking feedback (toasts) over native `alert()` and ensure dynamic status changes (like cart counts or quantities) use `aria-live` regions or descriptive `aria-label` attributes.
