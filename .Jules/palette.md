## 2026-04-06 - Improved Checkout Feedback
**Learning:** Replaced a blocking browser alert with a non-blocking toast notification. Using toast notifications provides a smoother, more modern experience that doesn't interrupt the user's flow. Global components like the Sonner Toaster should be added to the root layout to ensure consistency across all pages.
**Action:** Always prefer non-blocking feedback (like toasts) over disruptive browser alerts for non-critical confirmations.
