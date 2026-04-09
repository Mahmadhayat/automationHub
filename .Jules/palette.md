## 2026-04-09 - [Toast Notifications & Cart Accessibility]
**Learning:** Legacy `alert()` calls were used for cart actions, which are intrusive and block the main thread. Replacing them with `sonner` toasts provides a smoother, modern experience. Additionally, icon-only buttons in the cart were missing context for screen readers; adding `aria-label` and `aria-live="polite"` to quantity displays ensures accessibility for dynamic updates.
**Action:** Use `sonner` for all non-critical notifications and ensure all dynamic text updates (like cart quantities) are wrapped in `aria-live` regions.
