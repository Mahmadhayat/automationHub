## 2025-05-14 - [Improved non-blocking feedback and screen reader support]
**Learning:** Replacing blocking `alert()`/`confirm()` with non-blocking `sonner` toasts significantly improves the perceived quality of the interface. When adding `aria-label` to buttons that contain dynamic text (like cart counts), it's crucial to include the dynamic content in the label so screen reader users don't lose information.
**Action:** Use `sonner` for all async operation feedback and ensure `aria-label` reflects current UI state when overriding text content.
