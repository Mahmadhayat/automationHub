## 2024-05-22 - [Accessibility & Feedback]
**Learning:** Icon-only buttons (like X for close or +/- for quantity) are common but often lack ARIA labels, making them inaccessible to screen readers. Additionally, browser `alert()` calls disrupt the flow; non-blocking toasts like `sonner` provide better feedback without stopping the user.
**Action:** Always check for `aria-label` on `Button` components that only contain an icon. Use `sonner` for success/error feedback instead of browser defaults.
