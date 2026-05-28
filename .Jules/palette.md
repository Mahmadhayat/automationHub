## 2026-05-28 - [UX Feedback & Accessibility]
**Learning:** Replacing blocking browser `alert()` with non-blocking toast notifications (via `sonner`) improves user flow and "delight" by allowing continued interaction. Additionally, icon-only buttons (like wishlist hearts and cart controls) require explicit `aria-label` attributes to be accessible to screen readers, and dynamic status elements benefit from `aria-live` regions.
**Action:** Always prefer `sonner` for non-critical feedback and ensure all `Lucide` icon buttons have descriptive `aria-label` attributes.
