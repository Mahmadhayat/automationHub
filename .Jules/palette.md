## 2026-04-25 - Replacing alerts with toasts
**Learning:** Browser `alert()` calls are blocking and disrupt the user flow. Replacing them with non-blocking toast notifications improves the perceived performance and smoothness of the application.
**Action:** Always prefer `sonner` or similar toast libraries over native `alert()` for user feedback on actions like "Order placed" or "Item added to cart".
