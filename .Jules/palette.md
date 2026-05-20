## 2026-05-20 - Non-blocking Success Feedback
**Learning:** Replacing intrusive browser `alert()` with non-blocking `sonner` toasts significantly improves user flow and delight. Placing the `toast` call in the Context provider's action (outside the state updater) ensures global availability and avoids duplication in Strict Mode.

**Action:** Prefer `sonner` for all success/info notifications. Integrate `Toaster` in the root layout with `richColors` for high-quality default styling.

## 2026-05-20 - Icon-Only Button Accessibility
**Learning:** Icon-only buttons (like Lucide icons) are invisible to screen readers without explicit `aria-label` attributes. Using dynamic labels (e.g., `aria-label={\`Remove \${item.name} from cart\`}`) provides necessary context for non-visual users.

**Action:** Audit all `Button` and `button` elements using icon-only content; ensure every one has a descriptive `aria-label`.

## 2026-05-20 - Live Status Updates
**Learning:** Dynamic text changes (like quantity counts) require `aria-live="polite"` and `role="status"` to be announced by screen readers without interrupting the user.

**Action:** Use `role="status"` and `aria-live="polite"` for dynamic UI elements like cart counts or price totals.
