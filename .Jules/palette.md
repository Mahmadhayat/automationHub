## 2026-06-02 - Non-blocking Feedback & Sidebar Interaction
**Learning:** Replacing disruptive browser `alert()` with `sonner` toasts significantly improves the UX "flow," allowing users to continue browsing while receiving non-blocking confirmation of actions like checkouts. Additionally, implementing backdrop closure for sidebars (with proper event bubbling prevention) is a critical standard interaction that users expect.
**Action:** Always prioritize `sonner` for actionable feedback and ensure every modal/sidebar has a clear closure path (close button + backdrop click).
