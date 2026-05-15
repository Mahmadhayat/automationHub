## 2026-05-15 - Sonner Implementation
**Learning:** Leveraging a centralized toast notification system like `sonner` provides non-blocking feedback that improves the perceived speed and delight of the interface compared to browser alerts.
**Action:** Use `toast.success()` for constructive feedback and ensure it's triggered outside of React state updaters to avoid side-effects during re-renders.
