## 2026-04-29 - Global Toast & ARIA Feedback Integration
**Learning:** In a multi-vendor marketplace, replacing blocking `alert()` calls with non-blocking toasts like `sonner` significantly reduces friction during the checkout flow. Additionally, icon-only buttons in the cart (like 'Remove' or quantity controls) are common accessibility pitfalls that require explicit `aria-label` attributes to be navigable by screen readers.
**Action:** Always check for `alert()` or `confirm()` usage in core transaction flows and ensure every icon-only button has a descriptive ARIA label.
