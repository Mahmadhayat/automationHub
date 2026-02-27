## 2026-02-27 - Accessible Icon-Only Buttons and Non-blocking Feedback
**Learning:** Many interactive elements in this repository (Modals, Cart items) use icon-only buttons without descriptive labels, making them inaccessible to screen readers. Additionally, using blocking `alert()` calls for checkout disrupts the micro-UX flow.
**Action:** Ensure all `Button` components that only contain an icon have an explicit `aria-label`. Use the `sonner` library for non-blocking, integrated feedback for asynchronous or terminal actions.
