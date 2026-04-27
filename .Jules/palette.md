## 2026-04-27 - Toast Notifications & ARIA Patterns
**Learning:** In a multi-vendor marketplace, replacing browser alerts with non-blocking toasts significantly improves the flow of destructive or final actions like checkout. Additionally, ensuring cart counts are in ARIA live regions prevents screen reader users from missing state changes during item addition.
**Action:** Always prefer `sonner` toasts over `alert()` and wrap dynamic UI counters in `aria-live="polite"`.
