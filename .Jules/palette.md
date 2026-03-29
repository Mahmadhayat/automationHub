## 2026-03-29 - Enhancing feedback with non-blocking toasts
**Learning:** Replacing blocking browser `alert()` with non-blocking toast notifications (like `sonner`) improves user flow by providing feedback without requiring immediate modal interaction that halts the entire browser.
**Action:** Use `sonner` toasts for success/error feedback for non-critical async actions instead of `alert()` to maintain a smooth, modern user experience.
