## 2025-05-14 - Enhancing Feedback and Accessibility in Cart

**Learning:** Replacing blocking browser `alert()` with non-blocking toast notifications improves the flow of user interactions, making the experience feel more modern and less intrusive. Additionally, icon-only buttons require explicit `aria-label` attributes to be accessible to screen reader users, as the icons themselves don't provide textual context.

**Action:** Always prefer toast notifications for non-critical confirmations and ensure every icon-only button has a descriptive `aria-label`.
