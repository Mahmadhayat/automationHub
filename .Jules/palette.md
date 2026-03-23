## 2026-03-23 - Replace checkout alert with toast notification
**Learning:** Browser `alert()` calls are blocking and inconsistent with modern UI designs. Using a toast library like `sonner` provides a non-blocking, visually pleasant, and customizable feedback mechanism.
**Action:** Always prefer non-blocking notifications (toasts) over browser alerts for operation feedback. Ensure the `Toaster` provider is added at the root layout.
