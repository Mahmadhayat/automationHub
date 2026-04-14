## 2026-04-14 - Micro-UX Improvements in Multi-Vendor Marketplace
**Learning:** Replacing blocking browser alerts with non-blocking toast notifications (like sonner) provides a much smoother checkout experience. Additionally, ensuring all icon-only buttons in the cart have descriptive ARIA labels significantly improves accessibility for screen reader users.
**Action:** Always check for browser alerts in checkout or success flows and replace them with toasts. Maintain a habit of adding aria-labels to all icon-only buttons during component refactoring.
