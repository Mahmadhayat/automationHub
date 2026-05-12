## 2026-05-12 - Non-blocking Feedback & Accessible Cart Controls
**Learning:** Replacing browser `alert()` with non-blocking toast notifications (sonner) significantly improves the continuity of the shopping experience. Additionally, icon-only buttons in the cart require explicit `aria-label` and `aria-live` regions to ensure screen reader users are aware of quantity changes and item removals.
**Action:** Always prefer `sonner` for transactional feedback (like adding to cart or order confirmation) and ensure all icon-only buttons in complex UI components have descriptive ARIA labels.
