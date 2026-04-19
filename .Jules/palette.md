## 2026-04-19 - [Cart Accessibility & Notifications]
**Learning:** Icon-only buttons in the cart (Remove, Plus, Minus) lacked descriptive labels, making them inaccessible to screen readers. Additionally, generic browser alerts for checkout confirmation disrupt the user flow and lack visual consistency.
**Action:** Use `aria-label` for all icon-only buttons with dynamic context (e.g., product name) and implement `sonner` toasts with `richColors` for non-blocking, accessible feedback on critical actions.
