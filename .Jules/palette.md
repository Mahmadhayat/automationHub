## 2026-03-15 - Replaced browser alerts with non-blocking toast notifications
**Learning:** Replaced jarring browser `alert()` calls with `sonner` toast notifications to improve the micro-UX and maintain flow during async-like operations (checkout).
**Action:** Always check for `alert()` calls in interaction handlers and replace them with toast notifications for a smoother user experience.
