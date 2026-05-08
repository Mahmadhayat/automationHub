## 2026-05-08 - Replacing Blocking Alerts with Sonner Toasts
**Learning:** Browser-native `alert()` calls are blocking and inconsistent with modern UI/UX. Replacing them with non-blocking toast notifications (like Sonner) provides a smoother, more integrated experience while allowing users to continue interacting with the app.
**Action:** Use `toast.success()` or `toast.error()` from `sonner` for operation feedback, ensuring the `Toaster` provider is correctly placed in the root layout.
