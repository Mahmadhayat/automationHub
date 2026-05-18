## 2026-05-18 - Non-blocking Feedback & A11y in Cart Flows
**Learning:** Replacing blocking browser `alert()` calls with non-blocking toast notifications (via sonner) maintains user flow and prevents disruptive context switching during checkout. Additionally, ecommerce actions like "Remove" and "Quantity Change" require specific ARIA labels and live regions to ensure screen reader users can manage their cart autonomously.
**Action:** Always prefer non-blocking status feedback for non-destructive confirmations and ensure every icon-only control in a list has a unique, descriptive ARIA label.
