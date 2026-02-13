## 2025-05-14 - Non-blocking Feedback and Form Accessibility
**Learning:** Re-using existing toast libraries (like `sonner`) is preferred over blocking browser `alert()` calls for a seamless UX flow. Additionally, form labels in this repository often lack explicit `id/htmlFor` associations, which is a common but critical accessibility gap for screen readers.
**Action:** Always check for existing notification providers before implementing feedback, and proactively audit form inputs for missing label associations.
