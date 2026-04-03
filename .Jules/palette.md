## 2026-04-03 - [Improving Accessibility and Feedback in Cart]
**Learning:** Recommending a non-blocking toast (sonner) over alert() improves the flow, and adding aria-live="polite" to dynamic values like cart quantity is crucial for screen readers.
**Action:** Always include aria-live on dynamic text and prefer toasts for non-critical confirmations.
