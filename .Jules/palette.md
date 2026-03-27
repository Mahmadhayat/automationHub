## 2026-03-27 - Toast Notifications for Checkout
**Learning:** Using `sonner` for non-blocking notifications significantly improves the perceived responsiveness of checkout operations compared to blocking browser alerts.
**Action:** Replace legacy `alert()` calls with `toast` notifications, ensuring the `Toaster` is globally provided in the root layout.
