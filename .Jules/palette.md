2026-05-10
## 2026-05-10 - [Accessible Dynamic Feedback]
**Learning:** In a multi-vendor marketplace, providing both visual feedback (toasts) and programmatic feedback (ARIA labels with dynamic counts) is essential for a cohesive UX that serves all users. Using `aria-live="polite"` for quantity counters ensures screen readers announce updates without interrupting the flow.
**Action:** Always pair visual state changes (like 'item added') with corresponding ARIA updates and non-blocking notifications.
