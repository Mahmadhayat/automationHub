## 2026-05-31 - Enhance cart feedback and accessibility
**Learning:** Browser `alert()` calls are disruptive and should be replaced with non-blocking `sonner` toasts for a smoother user experience. Additionally, icon-only buttons require explicit `aria-label` attributes to be accessible to screen reader users.
**Action:** Use `toast.success` for non-critical confirmations and ensure all decorative or icon-only interactive elements have descriptive ARIA labels.
