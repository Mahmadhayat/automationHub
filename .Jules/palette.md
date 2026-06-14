## 2025-05-15 - [ARIA Live Regions for Cart Updates]
**Learning:** Screen readers often ignore updates to non-interactive elements like the cart count badge unless explicitly marked with `aria-live`. Adding `aria-live="polite"` ensures users are notified of cart changes without interruption.
**Action:** Always use `aria-live` regions or `role="status"` for dynamic UI updates that provide essential status information.
