## 2026-05-05 - Replacing Alerts with Non-blocking Notifications
**Learning:** Replaces standard browser alert() calls with non-blocking toast notifications using sonner significantly improves the user flow by providing feedback without requiring a disruptive user action to dismiss it.
**Action:** Use toast notifications for success/error feedback in future UX tasks to ensure a smooth, modern interaction pattern.

## 2026-05-05 - Accessibility for Icon-only Buttons
**Learning:** Screen readers cannot interpret icon-only buttons without an explicit aria-label, leaving users with visual impairments unable to understand the button's function.
**Action:** Always provide descriptive aria-labels for buttons that only contain icons, especially for critical actions like 'Remove', 'Close', or quantity adjustments.
