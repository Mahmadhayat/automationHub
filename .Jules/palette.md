## 2025-05-14 - Replacing Blocking Alerts with Sonner Toasts
**Learning:** Browser `alert()` calls are disruptive and block the main thread, leading to a poor user experience. Replacing them with non-blocking, accessible toast notifications (like `sonner`) maintains user flow and provides a more modern feel.
**Action:** Always prefer `sonner` toasts for non-critical feedback and ensure they are accessible with appropriate ARIA attributes.

## 2025-05-14 - Accessibility in Dynamic Lists
**Learning:** Icon-only buttons in dynamic lists (like cart items) need unique context for screen readers. Using dynamic `aria-label` attributes (e.g., `Remove ${item.name} from cart`) ensures users know exactly which item they are interacting with.
**Action:** Use template literals to provide specific item context in `aria-label` for recurring actions in lists.
