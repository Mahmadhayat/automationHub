## 2026-05-23 - [Cart Feedback and Accessibility]
**Learning:** Replacing blocking browser alerts with non-blocking toast notifications improves user flow and visual consistency. Adding ARIA labels to icon-only buttons and using aria-live for dynamic status updates is essential for a screen-reader friendly shopping experience.
**Action:** Always prefer 'sonner' for non-blocking feedback and ensure all control icons have descriptive aria-labels. Use aria-live="polite" on elements like cart counts or quantity displays.
