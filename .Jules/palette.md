## 2026-04-23 - [Notification Transition]
**Learning:** Replacing blocking `alert()` calls with non-blocking toast notifications significantly improves user flow but requires careful management of state-dependent feedback (e.g., confirming an item was added to the cart while the user is still browsing). In a multi-vendor marketplace, including item names in the toast provides essential context that reduces user cognitive load.
**Action:** Always prefer `sonner` for non-critical feedback and ensure toasts are descriptive (e.g., "Product name added to cart") rather than generic.
