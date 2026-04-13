## 2026-04-13 - Non-blocking Feedback & Dynamic ARIA Labels
**Learning:** Replacing blocking browser alerts with toast notifications significantly improves UX flow by not forcing user interaction to dismiss system messages. Additionally, dynamic ARIA labels for repetitive list actions (like cart items) provide essential context for screen reader users that static labels lack.
**Action:** Always prefer `sonner` or similar toast libraries over `alert()`. Ensure buttons in lists include item-specific context in their `aria-label`.
