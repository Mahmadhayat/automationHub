## 2025-05-15 - Feedback & Accessibility for Cart Actions
**Learning:** In a headless/AJAX-heavy marketplace, visual feedback (toasts) and semantic status updates (aria-live) are critical for bridging the gap between user action and state change. Using `aria-live="polite"` on dynamic quantity displays ensures screen readers announce updates without interrupting the flow.
**Action:** Always implement non-blocking notifications for background state changes and use ARIA live regions for key status indicators.
