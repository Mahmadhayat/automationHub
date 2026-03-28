## 2026-03-28 - Toast Notifications for Async/Pseudo-Async Actions
**Learning:** Replacing blocking `alert()` with non-blocking toast notifications significantly improves UX flow, especially when combined with descriptive details (like "Cash on Delivery") that would otherwise require multiple dialogs or cluttered UI text.
**Action:** Always check for legacy `alert()` calls in action handlers and replace them with `sonner` toasts when the library is available.

## 2026-03-28 - ARIA Labels for Icon-Only Buttons
**Learning:** Multi-vendor carts often have many similar-looking icon buttons (e.g., several "X" buttons for different items). Using dynamic ARIA labels like `aria-label={`Remove ${item.name} from cart`}` is crucial for screen reader users to understand the context of each action.
**Action:** Ensure icon-only buttons in lists or grids have context-specific labels rather than generic ones.
