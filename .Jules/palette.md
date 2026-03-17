## 2025-05-14 - Non-blocking Feedback & Dynamic A11y
**Learning:** In a multi-vendor marketplace, checkout feedback should be non-blocking to allow users to continue browsing or perform next steps without interruption. Additionally, dynamic updates like cart quantities need explicit `aria-live` regions to be perceivable by screen reader users.
**Action:** Use `sonner` for all success/error feedback and ensure `aria-live` is applied to quantity or status counters.
