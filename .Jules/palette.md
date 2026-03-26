## 2026-03-26 - [Toast Notifications for Cart Actions]
**Learning:** Replacing blocking browser alerts with non-blocking toast notifications improves user flow and allows for richer feedback (e.g., using the `description` field for product names).
**Action:** Always prefer non-blocking toasts for frequent user actions like adding items to a cart or confirming simple order placements.

## 2026-03-26 - [ARIA Labels for Icon-Only Buttons]
**Learning:** Screen reader users need descriptive labels for interactive elements that don't have text. Providing labels like "Close cart" or "Increase quantity" is essential for an accessible shopping experience.
**Action:** Ensure all icon-only buttons in the cart and elsewhere have explicit `aria-label` attributes.
