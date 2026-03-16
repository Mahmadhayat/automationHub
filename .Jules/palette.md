## 2024-05-23 - Micro-UX and Accessibility Enhancements

**Learning:** The application used standard browser `alert()` for checkout confirmation and lacked visual feedback for adding items to the cart. Additionally, several icon-only buttons (Close, Remove, Favorites) lacked ARIA labels, making the interface less accessible to screen reader users.

**Action:** Replaced `alert()` with `sonner` toast notifications for a non-blocking experience. Added `<Toaster />` to the root layout to enable global toast support. Implemented ARIA labels for all icon-only buttons and added `aria-live="polite"` to dynamic quantity indicators to ensure real-time updates are announced to assistive technologies.
