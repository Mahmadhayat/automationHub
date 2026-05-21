## 2026-05-21 - [Accessible Cart Interactions]
**Learning:** For non-interactive elements that display dynamic state (like cart item quantity), using `role="status"` and `aria-live="polite"` ensures screen readers announce updates without interrupting the user's flow. Browser `alert()` calls should be replaced with non-blocking toast notifications (using the project's `sonner` wrapper) to maintain a smooth, modern UX.
**Action:** Always check for existing UI notification wrappers in `components/ui/` and apply ARIA live regions to dynamic text updates.
