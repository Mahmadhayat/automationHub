## 2024-05-23 - Modernizing Feedback with Non-Blocking Toasts

**Learning:** Replacing blocking browser `alert()` calls with non-blocking toast notifications significantly improves the perceived smoothness of the application. It allows users to continue interacting with the UI while receiving confirmation of their actions. Using the `description` field in `toast.success()` is an effective way to provide secondary information (like delivery methods) without cluttering the main message.

**Action:** Always prefer `sonner` or a similar toast library over native `alert()` for better UX. Ensure the `Toaster` provider is added once at the root layout level.
