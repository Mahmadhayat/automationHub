## 2025-05-14 - Redundant Error Feedback in Forms
**Learning:** While non-blocking toast notifications are excellent for transient feedback, they should not replace persistent error messages in forms. Users might miss a toast if they look away or if it vanishes too quickly, leaving them without context on why a form submission failed.
**Action:** Always keep persistent error states visible near the relevant form fields even when adding global toast notifications.
