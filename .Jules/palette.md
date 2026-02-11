# Palette's Journal - Critical UX Learnings

## 2025-01-24 - Modernizing feedback with Sonner

**Learning:** Browsers' native `alert()` is blocking and disrupts the user flow, especially in modern SPAs where users expect seamless transitions. Replacing them with non-blocking toasts like `sonner` improves perceived performance and keeps the user in the context of their action.

**Action:** Always prefer `sonner` or a similar toast library for non-critical confirmations. Ensure the `Toaster` provider is at the root layout to handle global notifications.
