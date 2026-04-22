## 2026-04-22 - [Accessibility & Feedback loop]
**Learning:** Browser alerts break the user flow and are not accessible. Replacing them with toast notifications improves the visual polish, while adding ARIA labels and aria-live regions ensures that the shopping cart is usable for screen reader users who need real-time feedback on quantity changes.
**Action:** Always check for legacy alert() calls in core user flows like checkout and ensure icon-only buttons in drawers have descriptive aria-labels.
