## 2026-05-07 - Modernizing Feedback with Non-blocking Notifications
**Learning:** Replacing blocking browser `alert()` calls with `sonner` toasts significantly improves user flow. Using the `description` field in `toast.success()` allows for secondary context (like delivery methods) to be clearly communicated without cluttering the primary success message.
**Action:** Proactively identify and replace synchronous `alert()` calls in template code with asynchronous, accessible toast notifications to ensure a non-disruptive user experience.
