## 2026-04-02 - Enhanced Checkout Feedback and Accessibility
**Learning:** Replacing blocking `alert()` calls with non-blocking toast notifications improves the flow of user interactions, and using dynamic ARIA labels for repetitive list items (like cart items) provides essential context for screen reader users.
**Action:** Always prefer `sonner` toasts for success/error feedback and ensure icon-only buttons in lists have descriptive, item-specific `aria-label` attributes.
