## 2025-05-14 - [Replace Blocking Alerts with Toasts]
**Learning:** Browser alerts are blocking and inconsistent with modern UI design. Using a toast library like `sonner` provides a much better, non-blocking user experience that matches the application's theme.
**Action:** Always check for browser `alert()` or `confirm()` calls and replace them with toast notifications or themed dialogs where appropriate.

## 2025-05-14 - [Accessibility for Icon-Only Buttons]
**Learning:** Icon-only buttons are inaccessible to screen reader users unless they have a descriptive `aria-label`.
**Action:** Ensure all buttons that only contain an icon have an `aria-label` that describes the action. Use dynamic labels (e.g., including the item name) for better context.
