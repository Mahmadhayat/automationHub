## 2026-04-28 - [Toast Feedback and ARIA Labels]
**Learning:** Users often lack immediate feedback for background actions like "Add to Cart" or "Order Placed", leading to uncertainty. Additionally, icon-only buttons (like wishlist hearts or cart controls) are inaccessible to screen readers without explicit labels.
**Action:** Always pair background state changes with non-blocking toast notifications (using a themed `Toaster` if available) and ensure all icon-only buttons have descriptive `aria-label` attributes.
