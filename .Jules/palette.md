## 2025-01-24 - Non-blocking Feedback for Frequent Interactions

**Learning:** In highly interactive applications like Marketplaces, using browser `alert()` for routine actions (like order placement) or having no feedback for others (like adding to cart) creates a disjointed experience. Non-blocking toast notifications maintain flow while providing necessary confirmation.

**Action:** Use the existing `sonner` library for all cart-related feedback to ensure a consistent, non-disruptive user experience across the app.
