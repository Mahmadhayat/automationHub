## 2026-05-03 - Centralized Toast Notifications
**Learning:** For global state-triggered feedback (e.g., adding items to cart), placing the `toast` call directly inside the context provider (e.g., `CartContext.js`) ensures consistent behavior across all components that trigger the action, reducing duplication and potential for missing feedback.
**Action:** Always check if a global context exists for shared actions before implementing localized feedback.

## 2026-05-03 - Descriptive ARIA Labels for Dynamic Actions
**Learning:** When actions affect specific items in a list (e.g., "Remove", "Increase quantity"), generic `aria-label`s like "Remove" provide insufficient context for screen reader users. Including the item name (e.g., `aria-label={\`Remove \${item.name} from cart\`}`) significantly improves accessibility.
**Action:** Use template literals to include item context in ARIA labels for repetitive list actions.
