# Palette's Journal - Marketplace UX/Accessibility

## 2025-05-15 - Feedback and Accessibility Gaps in Cart Flow
**Learning:** The application uses `sonner` and `lucide-react` but lacked non-blocking feedback for primary actions (Add to Cart) and ARIA labels for icon-only control buttons. Icon-only buttons without labels are invisible to screen readers, and the absence of toasts leaves users uncertain if an action succeeded when the cart is closed.
**Action:** Always verify that icon-only buttons have `aria-label` and ensure global `Toaster` is active for non-blocking feedback on background state changes.
