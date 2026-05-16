## 2026-05-16 - Non-Blocking Feedback Patterns
**Learning:** Replacing blocking browser `alert()` with non-blocking toast notifications significantly improves user flow and perceived performance in commerce applications. Users can continue browsing while receiving feedback about their actions (e.g., "Item added to cart").
**Action:** Always prefer `sonner` or similar toast components for success/info messages over native alerts. Combine these with ARIA labels on icon-only buttons to ensure feedback is accessible to screen reader users.
