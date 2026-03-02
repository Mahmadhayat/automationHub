## 2024-05-24 - Enhancing Feedback and Accessibility in Marketplace UI

**Learning:** Replacing blocking browser `alert()` calls with non-blocking toast notifications significantly improves the user flow by providing immediate feedback without requiring explicit dismissal. Additionally, using React's `useId` hook ensures that form labels are reliably associated with their inputs, which is critical for screen reader accessibility in dynamic components like modals.

**Action:** Always prefer `sonner` or similar toast libraries for success/error feedback. For every icon-only button, ensure a descriptive `aria-label` is present. Use `useId` for all form fields to maintain unique IDs across the application.
